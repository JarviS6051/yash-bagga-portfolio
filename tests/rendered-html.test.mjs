import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the desktop homepage and project fallback", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Yash Bagga — Software Engineer Portfolio<\/title>/i,
  );
  assert.match(html, /Starting Yash OS/);
  assert.match(html, /<strong>Yash Bagga<\/strong>/);
  assert.equal(html.match(/<img[^>]+src="\/yash-bagga\.webp"/g)?.length, 2);
  assert.match(html, /README.txt/);
  assert.match(html, /I’m a backend engineer in Delhi/);
  assert.match(html, /Terminal/);
  assert.match(html, /Themes/);
  assert.match(html, /<noscript>/);
  assert.match(html, /\/work\/repex/);
  assert.match(html, /\/work\/exkuu/);
  assert.match(html, /Repex/);
  assert.match(html, /ExKuu/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /\/resume\/Yash_Bagga_Resume\.pdf/);
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|react-loading-skeleton/,
  );
});

for (const [slug, expected, demo] of [
  ["repex", "Reliability under real-world failure", "Follow a durable job"],
  [
    "exkuu",
    "One product, three prediction contracts",
    "Inspect three prediction contracts",
  ],
]) {
  test(`server-renders the ${slug} case study`, async () => {
    const response = await render(`/work/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(expected));
    assert.match(html, /Trace the system/);
    assert.match(html, new RegExp(demo));
    assert.match(html, /What this demonstrates/);
  });
}
