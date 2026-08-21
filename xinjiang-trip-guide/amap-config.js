/*
 * Public-safe default: the guide works with its Leaflet fallback and opens
 * each scenic stop in AMap without a key. To enable the embedded AMap JS API,
 * replace this object in your own deployment with a domain-restricted key and
 * its matching security configuration. Never publish someone else's key.
 */
window.TRIP_MAP_CONFIG = window.TRIP_MAP_CONFIG || {};
