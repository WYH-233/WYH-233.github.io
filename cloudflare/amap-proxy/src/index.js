const ALLOWED_ORIGIN = "https://wyh-233.github.io";
const SERVICE_PREFIX = "/_AMapService";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
  "Access-Control-Max-Age": "86400",
  Vary: "Origin",
};

function isAllowedSiteRequest(request) {
  const origin = request.headers.get("Origin");
  if (origin) return origin === ALLOWED_ORIGIN;

  const referer = request.headers.get("Referer") || "";
  try {
    return new URL(referer).origin === ALLOWED_ORIGIN;
  } catch (_) {
    return false;
  }
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function corsHeadersFor(request) {
  if (request.headers.get("Origin") !== ALLOWED_ORIGIN) return {};
  const headers = { ...CORS_HEADERS };
  const requestedHeaders = request.headers.get("Access-Control-Request-Headers");
  if (requestedHeaders) headers["Access-Control-Allow-Headers"] = requestedHeaders;
  return headers;
}

function makeUpstreamUrl(requestUrl, jsCode) {
  const relativePath = requestUrl.pathname.slice(SERVICE_PREFIX.length) || "/";
  const usesStyleApi = relativePath === "/v4/map/styles" || relativePath.startsWith("/v4/map/styles/");
  const upstream = new URL(relativePath + requestUrl.search, usesStyleApi
    ? "https://webapi.amap.com"
    : "https://restapi.amap.com");
  upstream.searchParams.set("jscode", jsCode);
  return upstream;
}

async function proxyAmap(request, env) {
  if (!isAllowedSiteRequest(request)) {
    return jsonResponse({ error: "forbidden" }, 403, corsHeadersFor(request));
  }

  if (!env.AMAP_JSCODE) {
    return jsonResponse({ error: "AMap security proxy is not configured" }, 503, corsHeadersFor(request));
  }

  if (!["GET", "POST"].includes(request.method)) {
    return jsonResponse({ error: "method not allowed" }, 405, {
      Allow: "GET, POST, OPTIONS",
      ...corsHeadersFor(request),
    });
  }

  const upstreamUrl = makeUpstreamUrl(new URL(request.url), env.AMAP_JSCODE);
  const upstreamHeaders = new Headers();
  for (const name of ["Accept", "Content-Type"]) {
    const value = request.headers.get(name);
    if (value) upstreamHeaders.set(name, value);
  }

  const init = {
    method: request.method,
    headers: upstreamHeaders,
    redirect: "follow",
  };
  if (request.method === "POST") init.body = request.body;

  try {
    const upstreamResponse = await fetch(upstreamUrl, init);
    const responseHeaders = new Headers(corsHeadersFor(request));
    for (const name of ["Content-Type", "Cache-Control", "ETag", "Last-Modified"]) {
      const value = upstreamResponse.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    responseHeaders.set("X-Content-Type-Options", "nosniff");

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error(JSON.stringify({
      event: "amap_proxy_error",
      method: request.method,
      path: new URL(request.url).pathname,
      message: error instanceof Error ? error.message : "unknown upstream error",
    }));
    return jsonResponse({ error: "upstream unavailable" }, 502, corsHeadersFor(request));
  }
}

function serveRuntimeConfig(request, env) {
  if (!isAllowedSiteRequest(request)) {
    return new Response("/* forbidden */", {
      status: 403,
      headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  if (!env.AMAP_WEB_KEY || !env.AMAP_JSCODE) {
    return new Response("window.TRIP_MAP_CONFIG = window.TRIP_MAP_CONFIG || {};", {
      status: 503,
      headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  const serviceHost = `${new URL(request.url).origin}${SERVICE_PREFIX}`;
  const config = { amapKey: env.AMAP_WEB_KEY, amapServiceHost: serviceHost };
  return new Response(`window.TRIP_MAP_CONFIG = ${JSON.stringify(config)};`, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "X-Content-Type-Options": "nosniff",
      Vary: "Origin",
    },
  });
}

function serveRuntimeConfigJson(request, env) {
  if (!isAllowedSiteRequest(request)) {
    return jsonResponse({ error: "forbidden" }, 403, corsHeadersFor(request));
  }

  if (!env.AMAP_WEB_KEY || !env.AMAP_JSCODE) {
    return jsonResponse({ error: "AMap configuration is not ready" }, 503, corsHeadersFor(request));
  }

  return jsonResponse({
    amapKey: env.AMAP_WEB_KEY,
    amapServiceHost: `${new URL(request.url).origin}${SERVICE_PREFIX}`,
  }, 200, corsHeadersFor(request));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return jsonResponse({ ok: true, service: "xinjiang-amap-proxy" });
    }

    if (url.pathname === "/amap-config.js" && request.method === "GET") {
      return serveRuntimeConfig(request, env);
    }

    if (url.pathname === "/config" && request.method === "GET") {
      return serveRuntimeConfigJson(request, env);
    }

    if (url.pathname === SERVICE_PREFIX && request.method === "OPTIONS") {
      return isAllowedSiteRequest(request)
        ? new Response(null, { status: 204, headers: corsHeadersFor(request) })
        : jsonResponse({ error: "forbidden" }, 403);
    }

    if (url.pathname.startsWith(`${SERVICE_PREFIX}/`)) {
      if (request.method === "OPTIONS") {
        return isAllowedSiteRequest(request)
          ? new Response(null, { status: 204, headers: corsHeadersFor(request) })
          : jsonResponse({ error: "forbidden" }, 403);
      }
      return proxyAmap(request, env);
    }

    return jsonResponse({ error: "not found" }, 404);
  },
};
