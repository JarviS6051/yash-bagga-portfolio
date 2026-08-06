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

test("server-renders the recruiter-focused homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Yash Bagga — Backend Engineer<\/title>/i);
  assert.match(
    html,
    /I build backend systems that stay correct in the real world\./,
  );
  assert.match(html, /Systems with real constraints\./);
  assert.match(html, /Kumpanio Private Limited/);
  assert.match(html, /Repex/);
  assert.match(html, /ExKuu/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /\/resume\/Yash_Bagga_Resume\.pdf/);
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|react-loading-skeleton/,
  );
});

for (const [slug, expected] of [
  ["repex", "Reliability under real-world failure"],
  ["exkuu", "One product, three prediction contracts"],
]) {
  test(`server-renders the ${slug} case study`, async () => {
    const response = await render(`/work/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(expected));
    assert.match(html, /Architecture at a glance/);
    assert.match(html, /Engineering outcomes/);
  });
}
