import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";

// Fake assets binding: echoes the pathname the worker would serve.
const env = {
  ASSETS: {
    fetch(request) {
      return new Response(new URL(request.url).pathname, { status: 200 });
    }
  }
};

function call(url, host) {
  return worker.fetch(new Request(url, { headers: host ? { host } : {} }), env);
}

test("main site passes requests straight through", async () => {
  const res = await call("https://williamlarsen.dk/projekter/", "williamlarsen.dk");
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "/projekter/");
});

test("old hosts redirect to the main domain", async () => {
  const res = await call("https://www.williamlarsen.dk/projekter/", "www.williamlarsen.dk");
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://williamlarsen.dk/projekter/");
});

test("photography on the main domain redirects to the subdomain", async () => {
  for (const [from, to] of [
    ["https://williamlarsen.dk/fotografi/", "https://foto.williamlarsen.dk/"],
    ["https://williamlarsen.dk/fotografi/bryllup/", "https://foto.williamlarsen.dk/bryllup/"],
    ["https://williamlarsen.dk/fotografi", "https://foto.williamlarsen.dk/"]
  ]) {
    const res = await call(from, "williamlarsen.dk");
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get("location"), to, from);
  }
});

test("photography host redirects legacy /fotografi/ prefix to root", async () => {
  for (const [from, to] of [
    ["https://foto.williamlarsen.dk/fotografi", "https://foto.williamlarsen.dk/"],
    ["https://foto.williamlarsen.dk/fotografi/", "https://foto.williamlarsen.dk/"],
    ["https://foto.williamlarsen.dk/fotografi/bryllup/", "https://foto.williamlarsen.dk/bryllup/"]
  ]) {
    const res = await call(from, "foto.williamlarsen.dk");
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get("location"), to, from);
  }
});

test("photography host maps pages to the /fotografi folder", async () => {
  const cases = [
    ["https://foto.williamlarsen.dk/", "/fotografi/"],
    ["https://foto.williamlarsen.dk/bryllup/", "/fotografi/bryllup/"],
    ["https://foto.williamlarsen.dk/style.css", "/fotografi/style.css"],
    ["https://foto.williamlarsen.dk/gallery.js", "/fotografi/gallery.js"]
  ];
  for (const [url, expected] of cases) {
    const res = await call(url, "foto.williamlarsen.dk");
    assert.equal(res.status, 200, url);
    assert.equal(await res.text(), expected, url);
  }
});

test("photography host leaves shared assets at the root", async () => {
  for (const path of [
    "/images/photography/Bryllup/PX7_0332-800.webp",
    "/nav.css",
    "/nav.js",
    "/apple-touch-icon.png",
    "/favicon.svg",
    "/pixel-william.js",
    "/widget.js"
  ]) {
    const res = await call(`https://foto.williamlarsen.dk${path}`, "foto.williamlarsen.dk");
    assert.equal(res.status, 200, path);
    assert.equal(await res.text(), path, path);
  }
});

test("English paths pass through on main site and map on photography host", async () => {
  for (const [url, host, expected] of [
    ["https://williamlarsen.dk/en/", "williamlarsen.dk", "/en/"],
    ["https://williamlarsen.dk/en/projects/sentinel/", "williamlarsen.dk", "/en/projects/sentinel/"],
    ["https://foto.williamlarsen.dk/en/", "foto.williamlarsen.dk", "/fotografi/en/"],
    ["https://foto.williamlarsen.dk/en/weddings/", "foto.williamlarsen.dk", "/fotografi/en/weddings/"]
  ]) {
    const res = await call(url, host);
    assert.equal(res.status, 200, url);
    assert.equal(await res.text(), expected, url);
  }
});

test("English photography legacy /fotografi/en/ paths redirect cleanly", async () => {
  for (const [url, host, to] of [
    ["https://williamlarsen.dk/fotografi/en/", "williamlarsen.dk", "https://foto.williamlarsen.dk/en/"],
    ["https://foto.williamlarsen.dk/fotografi/en/weddings/", "foto.williamlarsen.dk", "https://foto.williamlarsen.dk/en/weddings/"]
  ]) {
    const res = await call(url, host);
    assert.equal(res.status, 301, url);
    assert.equal(res.headers.get("location"), to, url);
  }
});
