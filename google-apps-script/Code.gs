const SPREADSHEET_ID = "1Rzice1lgwvYKDMK0K3vkNh_HXOUytv2A4YfWtHybUwA";
const DEFAULT_SHEET_NAME = "Feedback";

function doGet() {
  return jsonOutput({
    ok: true,
    message: "Delora Feedback Hub Apps Script is running.",
  });
}

function doPost(e) {
  try {
    const payload = parsePayload(e);
    const sheet = getTargetSheet(payload.sheetName || DEFAULT_SHEET_NAME);
    const headers = normalizeHeaders(payload.headers || []);
    const row = payload.row || {};

    const finalHeaders = ensureHeaders(sheet, headers);
    sheet.appendRow(finalHeaders.map((header) => row[header] || ""));

    return jsonOutput({
      ok: true,
      message: "Feedback saved.",
      sheetName: sheet.getName(),
    });
  } catch (error) {
    return jsonOutput({
      ok: false,
      message: error.message,
    });
  }
}

function parsePayload(e) {
  if (e.parameter && e.parameter.payload) {
    return JSON.parse(e.parameter.payload);
  }

  return JSON.parse((e.postData && e.postData.contents) || "{}");
}

function getTargetSheet(sheetName) {
  const spreadsheet = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error("No active spreadsheet. Open Apps Script from your Google Sheet, or set SPREADSHEET_ID.");
  }

  return spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);
}

function normalizeHeaders(headers) {
  if (!headers.length) {
    throw new Error("Payload is missing headers.");
  }
  return headers.map(String);
}

function ensureHeaders(sheet, headers) {
  const firstRow = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  const hasAnyHeader = firstRow.some(Boolean);

  if (!hasAnyHeader) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return headers;
  }

  const existingLastColumn = Math.max(sheet.getLastColumn(), 1);
  const currentHeaders = sheet.getRange(1, 1, 1, existingLastColumn).getValues()[0].map(String);
  const missingHeaders = headers.filter((header) => !currentHeaders.includes(header));

  if (missingHeaders.length) {
    sheet
      .getRange(1, currentHeaders.length + 1, 1, missingHeaders.length)
      .setValues([missingHeaders]);
  }

  return currentHeaders.concat(missingHeaders);
}

function jsonOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
