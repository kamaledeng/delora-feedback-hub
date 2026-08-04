const SPREADSHEET_ID = "1Rzice1lgwvYKDMK0K3vkNh_HXOUytv2A4YfWtHybUwA";
const SHEET_NAME = "Feedback";

const DEFAULT_HEADERS = [
  "created_at",
  "creator",
  "discord_username",
  "x_username",
  "wallet_address",
  "wallet_network",
  "page_url",
  "public_sheet_url",
  "feedback_summary",
  "raw_payload"
];

function doGet() {
  try {
    if (arguments[0] && arguments[0].parameter && arguments[0].parameter.payload) {
      return saveFeedback(readPayload(arguments[0]));
    }
  } catch (error) {
    return json({
      ok: false,
      message: error.message
    });
  }

  return json({
    ok: true,
    message: "Delora Feedback Hub Apps Script is running.",
    spreadsheetId: SPREADSHEET_ID,
    sheetName: SHEET_NAME
  });
}

function doPost(e) {
  try {
    return saveFeedback(readPayload(e));
  } catch (error) {
    return json({
      ok: false,
      message: error.message
    });
  }
}

function testWrite() {
  const fakeEvent = {
    parameter: {
      payload: JSON.stringify({
        row: {
          creator: "kamalz",
          discord_username: "test-discord",
          x_username: "@test",
          feedback_summary: "Manual Apps Script test row."
        }
      })
    }
  };

  return doPost(fakeEvent);
}

function saveFeedback(payload) {
  const row = payload.row || payload;
  const sheet = getSheet();
  const headers = getHeaders(sheet, payload.headers || DEFAULT_HEADERS, row);

  const record = {
    created_at: new Date(),
    creator: row.creator || "kamalz",
    discord_username: row.discord_username || row.discordUsername || "",
    x_username: row.x_username || row.xUsername || "",
    wallet_address: row.wallet_address || row.address || "Not connected",
    wallet_network: row.wallet_network || row.chainLabel || "EVM ready",
    page_url: row.page_url || row.pageUrl || "",
    public_sheet_url: row.public_sheet_url || row.publicSheetUrl || "",
    feedback_summary: row.feedback_summary || "",
    raw_payload: JSON.stringify(payload)
  };

  Object.keys(row).forEach(function (key) {
    if (!(key in record)) {
      record[key] = row[key];
    }
  });

  ensureHeaders(sheet, headers);
  sheet.appendRow(headers.map(function (header) {
    return record[header] || "";
  }));

  return json({
    ok: true,
    message: "Feedback saved.",
    sheetName: sheet.getName()
  });
}

function readPayload(e) {
  if (e && e.parameter && e.parameter.payload) {
    return JSON.parse(e.parameter.payload);
  }

  if (e && e.postData && e.postData.contents) {
    return JSON.parse(e.postData.contents);
  }

  return {};
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}

function getHeaders(sheet, requestedHeaders, row) {
  const existing = sheet.getLastColumn() > 0
    ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].filter(String)
    : [];

  const wanted = requestedHeaders && requestedHeaders.length ? requestedHeaders : DEFAULT_HEADERS;
  const rowKeys = Object.keys(row || {});
  const merged = existing.concat(wanted, rowKeys);

  return merged.filter(function (header, index) {
    return header && merged.indexOf(header) === index;
  });
}

function ensureHeaders(sheet, headers) {
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
}

function json(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
