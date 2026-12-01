// Google Apps Script — receives Breek free-visibility-report requests from
// /api/report-request and appends a row to the "Report Requests" tab of
// your Leads spreadsheet.
//
// Setup (one time, ~5 min):
//   1. Open your existing Leads Google Sheet (the same one with the
//      "Website Forms" tab).
//   2. Extensions → Apps Script → New script. Paste this entire file. Save.
//   3. Deploy → New deployment → gear icon → Web app.
//        Description:      Breek free-report webhook
//        Execute as:       Me
//        Who has access:   Anyone
//      Click Deploy, authorize when prompted, and copy the "/exec" Web app URL.
//   4. In Vercel → Settings → Environment Variables, add:
//        Name:   REPORT_WEBHOOK_URL
//        Value:  the /exec URL from step 3
//        Environments: Production, Preview, Development
//      Redeploy once from Vercel so the new var takes effect.
//
// If you ever edit this script, you must Deploy → Manage deployments →
// pencil icon → Version: New version, or the live endpoint keeps running
// the old code.
//
// Each submission appends: receivedAt, businessName, name, email, phone,
// challenge, placeId, placeAddress, source, page, userAgent.

const SHEET_NAME = "Report Requests";
const HEADERS = [
  "receivedAt",
  "businessName",
  "name",
  "email",
  "phone",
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
      payload.challenge || "",
      payload.placeId || "",
      payload.placeAddress || "",
      payload.source || "",
      payload.page || "",
      payload.userAgent || "",
    ];
    sheet.appendRow(row);
    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, info: "Breek free-report webhook is live." })
  ).setMimeType(ContentService.MimeType.JSON);
}

// The Breek API route POSTs JSON with Content-Type: application/json, but
// Apps Script's e.parameter is only populated for form-encoded bodies. For
// JSON we have to read e.postData.contents and parse it. Handle both for
// safety.
function parsePayload(e) {
  if (!e) return {};
  if (e.postData && e.postData.contents && e.postData.type &&
      e.postData.type.indexOf("application/json") !== -1) {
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
