const MAIN_HOST = "williamlarsen.dk";
const FOTO_HOST = "foto.williamlarsen.dk";

// Assets that live at the root of the public folder and are shared by both sites.
const SHARED_PREFIXES = [
  "/images/",
  "/nav.css",
  "/nav.js",
  "/nav-",
  "/favicon",
  "/apple-touch-icon.png",
  "/pixel-william.js",
  "/widget.js"
];

function isShared(pathname) {
  return SHARED_PREFIXES.some(prefix => pathname.startsWith(prefix));
}

// On the photography host every page lives under /fotografi/ in the assets
// folder, but should be served from the root of the subdomain.
function fotoAssetPath(pathname) {
  if (isShared(pathname)) return pathname;
  if (pathname.startsWith("/fotografi/")) return pathname;
  if (pathname === "/") return "/fotografi/";
  return `/fotografi${pathname}`;
}

function secureRedirect(url) {
  return new Response(null, {
    status: 301,
    headers: {
      Location: url,
      "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Locally wrangler reports localhost in the URL, so read the host header too.
    const host = (request.headers.get("host") || url.hostname).split(":")[0].toLowerCase();

    // Old hosts keep pointing at the main site.
    if (host === "portfolio.williamlarsen.dk" || host === "www.williamlarsen.dk") {
      const target = new URL(request.url);
      target.protocol = "https:";
      target.hostname = MAIN_HOST;
      return secureRedirect(target.toString());
    }

    // Photography now lives on its own subdomain.
    if (host === FOTO_HOST) {
      if (url.pathname === "/fotografi" || url.pathname.startsWith("/fotografi/")) {
        const target = new URL(request.url);
        target.protocol = "https:";
        target.hostname = FOTO_HOST;
        const rest = url.pathname.replace(/^\/fotografi/, "");
        target.pathname = rest || "/";
        return secureRedirect(target.toString());
      }
      const target = new URL(request.url);
      target.pathname = fotoAssetPath(url.pathname);
      return env.ASSETS.fetch(new Request(target.toString(), request));
    }

    // Photography paths on the main site are gone for good.
    if (url.pathname === "/fotografi" || url.pathname.startsWith("/fotografi/")) {
      const target = new URL(request.url);
      target.protocol = "https:";
      target.hostname = FOTO_HOST;
      const rest = url.pathname.replace(/^\/fotografi/, "");
      target.pathname = rest || "/";
      return secureRedirect(target.toString());
    }

    return env.ASSETS.fetch(request);
  }
};
