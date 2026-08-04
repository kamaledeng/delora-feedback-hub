import assert from "node:assert/strict";
import test from "node:test";

import {
  DELORA_RESOURCES,
  DEFAULT_APPS_SCRIPT_URL,
  FEEDBACK_QUESTIONS,
  PUBLIC_SPREADSHEET_URL,
  buildFeedbackSummary,
  buildSubmittedMessage,
  buildSpreadsheetCsv,
  buildSpreadsheetPayload,
  buildSpreadsheetRow,
  buildSpreadsheetTsv,
  buildShareUrl,
  formatAddress,
} from "../src/feedback.js";

test("includes many Delora-focused ABCD questions", () => {
  assert.ok(FEEDBACK_QUESTIONS.length >= 18);
  for (const question of FEEDBACK_QUESTIONS) {
    assert.equal(question.options.length, 4);
    assert.deepEqual(
      question.options.map((option) => option.key),
      ["A", "B", "C", "D"],
    );
  }
});

test("includes official Delora resources", () => {
  const urls = DELORA_RESOURCES.map((resource) => resource.url);

  assert.ok(urls.includes("https://delora.build/"));
  assert.ok(urls.includes("https://docs.delora.build/"));
  assert.ok(urls.includes("https://x.com/deloraprotocol"));
  assert.ok(urls.includes("https://github.com/DeloraProtocol"));
  assert.ok(urls.includes("https://link3.to/deloraprotocol"));
});

test("includes the configured Apps Script endpoint", () => {
  assert.equal(
    DEFAULT_APPS_SCRIPT_URL,
    "https://script.google.com/macros/s/AKfycby7Ajxar4_jfLML_JKN1moqJ2H0NxyTEUmJbpkjj6GGDGaiWPn1zojqa_Y1qat-QzfcZw/exec",
  );
});

test("includes the public spreadsheet URL", () => {
  assert.equal(
    PUBLIC_SPREADSHEET_URL,
    "https://docs.google.com/spreadsheets/d/1Rzice1lgwvYKDMK0K3vkNh_HXOUytv2A4YfWtHybUwA/edit?usp=sharing",
  );
});

test("formats connected EVM addresses", () => {
  assert.equal(
    formatAddress("0x1234567890abcdef1234567890abcdef12345678"),
    "0x1234...5678",
  );
  assert.equal(formatAddress(""), "Not connected");
});

test("builds a useful feedback summary from answers", () => {
  const answers = {
    impression: "A",
    trust: "C",
    docs: "B",
    community: "D",
  };

  const summary = buildFeedbackSummary(answers, {
    address: "0x1234567890abcdef1234567890abcdef12345678",
    chainLabel: "Base",
  });

  assert.match(summary, /Delora Builder Feedback/i);
  assert.match(summary, /Base/i);
  assert.match(summary, /Live demo or playground/i);
  assert.match(summary, /Bug bounty program/i);
});

test("builds an X intent URL", () => {
  const url = buildShareUrl("https://example.com/delora-feedback");

  assert.ok(url.startsWith("https://twitter.com/intent/tweet?"));
  assert.match(decodeURIComponent(url), /@deloraprotocol/);
  assert.match(decodeURIComponent(url), /https:\/\/example.com\/delora-feedback/);
});

test("builds a post-submit thank you message", () => {
  const message = buildSubmittedMessage({
    discordUsername: "kamalz#1234",
    xUsername: "@direumatteul",
  });

  assert.match(message, /Thank you/i);
  assert.match(message, /feedback has been submitted/i);
  assert.match(message, /kamalz#1234/);
  assert.match(message, /@direumatteul/);
  assert.match(message, /public spreadsheet/i);
});

test("builds spreadsheet-ready CSV and TSV exports", () => {
  const answers = {
    impression: "A",
    trust: "C",
  };
  const meta = {
    address: "0x1234567890abcdef1234567890abcdef12345678",
    chainLabel: "Base (8453)",
    creator: "kamalz",
    creatorX: "https://x.com/direumatteul",
    discordUsername: "kamalz#1234",
    xUsername: "@direumatteul",
    pageUrl: "https://example.com/delora-feedback",
  };

  const row = buildSpreadsheetRow(answers, meta);
  assert.equal(row.creator, "kamalz");
  assert.equal(row.discord_username, "kamalz#1234");
  assert.equal(row.x_username, "@direumatteul");
  assert.equal(row.public_sheet_url, PUBLIC_SPREADSHEET_URL);
  assert.equal(row.wallet_address, meta.address);
  assert.equal(row.impression, "A. Clear, professional, and infrastructure-focused");
  assert.equal(row.trust, "C. Live demo or playground");

  const csv = buildSpreadsheetCsv(answers, meta);
  assert.match(csv, /creator,discord_username,x_username,wallet_address,wallet_network/);
  assert.match(csv, /"0x1234567890abcdef1234567890abcdef12345678"/);

  const tsv = buildSpreadsheetTsv(answers, meta);
  assert.match(tsv, /creator\tdiscord_username\tx_username\twallet_address\twallet_network/);
  assert.match(tsv, /kamalz\tkamalz#1234\t@direumatteul\t0x1234567890abcdef1234567890abcdef12345678\tBase \(8453\)/);
});

test("builds Apps Script payload for Google Sheets append", () => {
  const payload = buildSpreadsheetPayload(
    { impression: "A", trust: "C" },
    {
      address: "0x1234567890abcdef1234567890abcdef12345678",
      chainLabel: "Base (8453)",
      discordUsername: "kamalz#1234",
      xUsername: "@direumatteul",
      pageUrl: "https://example.com",
    },
  );

  assert.equal(payload.sheetName, "Feedback");
  assert.ok(payload.headers.includes("feedback_summary"));
  assert.ok(payload.headers.includes("discord_username"));
  assert.ok(payload.headers.includes("x_username"));
  assert.equal(payload.row.creator, "kamalz");
  assert.equal(payload.row.discord_username, "kamalz#1234");
  assert.equal(payload.row.x_username, "@direumatteul");
  assert.equal(payload.row.trust, "C. Live demo or playground");
});
