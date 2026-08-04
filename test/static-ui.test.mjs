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

test("summary panel does not show a generated feedback output textarea", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.doesNotMatch(html, /Generated Feedback/);
  assert.doesNotMatch(html, /<textarea id="summary"/);
});

test("primary feedback actions stay focused on submit only", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const actionsMarkup = html.match(/<div class="summary-actions"[\s\S]*?<\/div>/)?.[0] || "";

  assert.match(actionsMarkup, /id="sendToSheet"[\s\S]*Submit Feedback/);
  assert.doesNotMatch(actionsMarkup, /Copy Feedback/);
  assert.doesNotMatch(actionsMarkup, /Copy Sheet Row/);
  assert.doesNotMatch(actionsMarkup, /Download CSV/);
  assert.doesNotMatch(actionsMarkup, /Share to X/);
});

test("app script never resets the submit button to Google Sheet wording", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.doesNotMatch(app, /Send to Google Sheet/);
  assert.match(app, /Submit Feedback/);
});

test("Apps Script code accepts form payload submissions", async () => {
  const code = await readFile(new URL("../google-apps-script/Code.gs", import.meta.url), "utf8");

  assert.match(code, /function readPayload/);
  assert.match(code, /e\.parameter\.payload/);
  assert.match(code, /function testWrite/);
  assert.match(code, /function saveFeedback/);
  assert.match(code, /doGet\(\)/);
});

test("Vercel deploy uses an explicit static build output", async () => {
  const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

  assert.equal(vercel.framework, null);
  assert.equal(vercel.outputDirectory, "dist");
  assert.equal(vercel.buildCommand, "npm run build");
  assert.equal(packageJson.scripts.build, "node scripts/build.mjs");
});
