// Google Apps Script — receives Breek free-visibility-report requests from
// /api/report-request and appends a row to the "Free Visibility Check
// Leads" tab of your Leads spreadsheet.
//
// Setup (one time, ~5 min):
//   1. Open your existing Leads Google Sheet.
//   2. Extensions → Apps Script. Replace the existing Code.gs with this
//      entire file. Save.
//   3. Deploy → Manage deployments → pencil icon → Version: "New version"
//      → Deploy. The /exec URL stays the same.
//   4. In Vercel → Settings → Environment Variables, add:
//        REPORT_WEBHOOK_URL  =  the /exec URL
//      Then: Deployments → latest → Redeploy.
//
// If you ever edit this file, you must Deploy → Manage deployments →
// pencil icon → Version: New version, or the live endpoint keeps running
// the old code.
//
// Each submission appends: receivedAt, businessName, name, email, phone,
// role, challenge, placeId, placeAddress, source, page, userAgent.

const SHEET_NAME = "Free Visibility Check Leads";
const HEADERS = [
  "receivedAt",
  "businessName",
  "name",
  "email",
  "phone",
  "role",
  "challenge",
  "placeId",
  "placeAddress",
  "source",
  "page",
  "userAgent",
];

function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    const payload = parsePayload(e);
    const row = [
      payload.receivedAt || new Date(),
      payload.businessName || "",
      payload.name || "",
      payload.email || "",
      payload.phone || "",
      payload.role || "",
      payload.challenge || "",
      payload.placeId || "",
      payload.placeAddress || "",
      payload.source || "",
      payload.page || "",
      payload.userAgent || "",
    ];
    sheet.appendRow(row);
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, info: "Breek free-report webhook is live." });
}

// The Breek API route POSTs JSON with Content-Type: application/json, but
// Apps Script's e.parameter is only populated for form-encoded bodies. For
// JSON we have to read e.postData.contents and parse it.
function parsePayload(e) {
  if (!e) return {};
  if (
    e.postData &&
    e.postData.contents &&
    e.postData.type &&
    e.postData.type.indexOf("application/json") !== -1
  ) {
    try {
      return JSON.parse(e.postData.contents) || {};
    } catch (_) {
      return {};
    }
  }
  return (e.parameter) || {};
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
