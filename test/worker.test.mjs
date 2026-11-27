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

test("photography host maps pages to the /fotografi folder", async () => {
  const cases = [
    ["https://foto.williamlarsen.dk/", "/fotografi/index.html"],
    ["https://foto.williamlarsen.dk/bryllup/", "/fotografi/bryllup/"],
    ["https://foto.williamlarsen.dk/style-20261030.css", "/fotografi/style-20261030.css"],
    ["https://foto.williamlarsen.dk/fotografi/bryllup/", "/fotografi/bryllup/"]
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
    "/nav-20261021c.css",
    "/favicon.svg",
    "/pixel-william.js",
    "/widget.js"
  ]) {
    const res = await call(`https://foto.williamlarsen.dk${path}`, "foto.williamlarsen.dk");
    assert.equal(await res.text(), path, path);
  }
});
