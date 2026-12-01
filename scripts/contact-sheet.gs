// Google Apps Script — single doPost that routes two different Breek
// webhooks to two tabs of the same Leads spreadsheet:
//
//   1. Contact form   → appends to "Website Forms"   (form-encoded POST
//                        from src/components/ContactFormModal.tsx)
//   2. Report request → appends to "Report Requests" (JSON POST from
//                        src/app/api/report-request/route.ts)
//
// Setup (one time, ~5 min):
//   1. Open your existing Leads Google Sheet.
//   2. Extensions → Apps Script. Replace the existing Code.gs with this
//      entire file. Save.
//   3. Deploy → Manage deployments → pencil icon → Version: "New version"
//      → Deploy. The /exec URL stays the same.
//   4. In Vercel → Settings → Environment Variables, add:
//        REPORT_WEBHOOK_URL  =  the same /exec URL
//      (CONTACT_SHEET_WEBHOOK_URL in src/lib/config.ts already uses the
//      same URL — no change needed there.)
//   5. Vercel → Deployments → latest → Redeploy.
//
// If you ever edit this file, you must Deploy → Manage deployments →
// pencil icon → Version: New version, or the live endpoint keeps running
// the old code.

const CONTACT_SHEET_NAME = "Website Forms";
const CONTACT_HEADERS = [
  "receivedAt",
  "submittedAt",
  "name",
  "email",
  "company",
  "phone",
  "projectType",
  "budget",
  "message",
  "source",
  "page",
];

const REPORT_SHEET_NAME = "Report Requests";
const REPORT_HEADERS = [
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
    const payload = parsePayload(e);
    if (isReportPayload(payload)) {
      appendReportRow(payload);
    } else {
      appendContactRow(payload);
    }
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    info: "Breek combined webhook is live (contact + report-request).",
  });
}

function parsePayload(e) {
  if (!e) return {};
  // Report-request route sends JSON; contact form sends form-encoded.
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

function isReportPayload(p) {
  // The report-request POST always includes a businessName; the contact
  // form always includes a projectType (required select field).
  return Boolean(p && p.businessName);
}

function appendContactRow(p) {
  const sheet = getOrCreateSheet(CONTACT_SHEET_NAME, CONTACT_HEADERS);
  sheet.appendRow([
    new Date(),
    p.submittedAt || "",
    p.name || "",
    p.email || "",
    p.company || "",
    p.phone || "",
    p.projectType || "",
    p.budget || "",
    p.message || "",
    p.source || "",
    p.page || "",
  ]);
}

function appendReportRow(p) {
  const sheet = getOrCreateSheet(REPORT_SHEET_NAME, REPORT_HEADERS);
  sheet.appendRow([
    p.receivedAt || new Date(),
    p.businessName || "",
    p.name || "",
    p.email || "",
    p.phone || "",
    p.challenge || "",
    p.placeId || "",
    p.placeAddress || "",
    p.source || "",
    p.page || "",
    p.userAgent || "",
  ]);
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
