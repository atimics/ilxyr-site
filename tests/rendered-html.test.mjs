import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the public experiment guide", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>ilXyr Experiments — Run the claim\. Keep the evidence\.<\/title>/i);
  assert.match(html, /Run the claim/);
  assert.match(html, /Experiment registry/);
  assert.match(html, /SOL-RETRO-001/);
  assert.match(html, /ZERO-Q22R-002/);
  assert.match(html, /ZERO-Q22R-ALL/);
  assert.match(html, /EXP-001 runbook/);
  assert.match(html, /Three evidence lanes/);
  assert.match(html, /27 \/ 27/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site|codex-preview/i);
});

test("publishes honest experiment states", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /Integer successor v2/);
  assert.match(html, /25,347,655/);
  assert.match(html, /Q2\.2-R seed 2/);
  assert.match(html, /selected model is public and hash-pinned/i);
  assert.match(html, /97\.6% exact requests/);
  assert.match(html, /Q2\.2-R family decision/);
  assert.match(html, /1 go · 2 no-go/);
  assert.match(html, /ZERO\.4 is not promoted/);
  assert.match(html, /neither failed seed touched its disjoint/i);
  assert.match(html, /source repository remains private/i);
  assert.doesNotMatch(html, /repository omits the selected model and source data/);
  assert.doesNotMatch(html, /No evidence is registered/);
  assert.match(html, /Ready to freeze/);
  assert.match(html, /signed epoch policy/i);
});
