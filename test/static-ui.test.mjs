import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("top navigation uses a single Delora logo asset", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const brandMarkup = html.match(/<a class="brand"[\s\S]*?<\/a>/)?.[0] || "";
  const imageCount = [...brandMarkup.matchAll(/<img\b/g)].length;

  assert.equal(imageCount, 1);
  assert.match(brandMarkup, /delora-logotype\.svg/);
});

test("submission flow has submit, thank you, share, and disconnect controls", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /id="sendToSheet"[\s\S]*Submit Feedback/);
  assert.match(html, /id="disconnectWallet"/);
  assert.match(html, /id="submitSuccess"/);
  assert.match(html, /Thank you/);
  assert.match(html, /id="submittedShareX"/);
  assert.match(html, /id="submittedSheet"/);
});
