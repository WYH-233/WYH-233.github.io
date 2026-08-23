# AMap security proxy

Cloudflare Worker used by the Xinjiang trip guide. It keeps the AMap
`securityJsCode` out of the public GitHub repository and only accepts browser
requests originating from the published guide.

Required Worker secrets:

- `AMAP_WEB_KEY`
- `AMAP_JSCODE`

The public AMap `serviceHost` is the deployed Worker URL followed by
`/_AMapService`.
