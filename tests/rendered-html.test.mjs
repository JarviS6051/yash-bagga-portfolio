import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

function assertTabIcons(html) {
  const links = html.match(/<link\b[^>]*rel="icon"[^>]*>/gi) ?? [];
  assert.equal(links.length, 2);
  for (const [type, size] of [
    ["image/svg+xml", "any"],
    ["image/png", "32x32"],
  ]) {
    const tag = links.find((link) => link.includes(`type="${type}"`));
    assert.ok(tag?.includes(`sizes="${size}"`));
    const origin = "https://yash-bagga-backend-portfolio-lac.vercel.app";
    const url = new URL(tag.match(/href="([^"]+)"/)[1], origin);
    assert.equal(url.origin, origin);
    const path = url.pathname;
    assert.match(path, /^\/yb-[a-f0-9]+\.(svg|png)$/);
    const asset = readFileSync(new URL("../public" + path, import.meta.url));
    if (size === "any") assert.match(asset.toString(), /<svg\b/);
    else
      assert.equal(`${asset.readUInt32BE(16)}x${asset.readUInt32BE(20)}`, size);
  }
}

function assertShareImage(html) {
  const tags = html.match(/<meta\b[^>]+>/gi) ?? [];
  const values = (key) =>
    tags
      .filter(
        (tag) =>
          tag.includes(`property="${key}"`) || tag.includes(`name="${key}"`),
      )
      .map((tag) => tag.match(/content="([^"]*)"/)?.[1]);
  const images = values("og:image");
  assert.equal(images.length, 1);
  assert.deepEqual(values("twitter:image"), images);
  const url = new URL(images[0]);
  assert.equal(
    url.origin,
    "https://yash-bagga-backend-portfolio-lac.vercel.app",
  );
  assert.match(url.pathname, /^\/og-yash-desktop-[a-f0-9]+\.png$/);
  const png = readFileSync(
    new URL("../public" + url.pathname, import.meta.url),
  );
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert.deepEqual(values("og:image:width"), ["1200"]);
  assert.deepEqual(values("og:image:height"), ["630"]);
  assert.deepEqual(values("og:image:type"), ["image/png"]);
  assert.ok(
    png.equals(readFileSync(new URL("../public/og.png", import.meta.url))),
  );
}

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
  assertTabIcons(html);
  assertShareImage(html);
  assert.match(
    html,
    /<title>Yash Bagga — Software Engineer Portfolio<\/title>/i,
  );
  assert.match(html, /class="yash-os mac"/);
  assert.match(
    html,
    /<button[^>]+role="switch"[^>]+aria-checked="true"[^>]+aria-label="macOS layout"/,
  );
  assert.match(html, /Switch to Yash OS/);
  assert.match(html, /<h1>Yash Bagga<\/h1>/);
  assert.equal(html.match(/<img[^>]+src="\/yash-bagga\.webp"/g)?.length, 1);
  assert.match(html, /About Me/);
  assert.match(html, /I build APIs and background jobs with Go and PostgreSQL/);
  assert.match(html, /Terminal/);
  assert.match(html, /Appearance/);
  for (const action of ["minimize", "zoom", "close"]) {
    assert.match(html, new RegExp('data-action="' + action + '"'));
  }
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
    assertTabIcons(html);
    assertShareImage(html);
    assert.match(html, /class="yash-os mac"/);
    assert.match(html, /role="switch"/);
    assert.match(html, /data-page="study"/);
    assert.match(html, /aria-label="Case study sections"/);
    assert.match(html, /href="\/#work"/);
    assert.match(
      html,
      new RegExp('href="/work/' + (slug === "repex" ? "exkuu" : "repex") + '"'),
    );
    assert.doesNotMatch(html, /site-header|site-footer|wm-case/);
    assert.match(html, new RegExp(expected));
    assert.match(html, /Trace the system/);
    assert.match(html, new RegExp(demo));
    assert.match(html, /What this demonstrates/);
  });
}
