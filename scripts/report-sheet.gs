// Google Apps Script. Receives Breek Social Visibility Report requests from
// /api/report-request and appends a row to the "Free Visibility Check Leads"
// tab of your Leads spreadsheet. (The tab keeps its original name so existing
// rows and new rows stay together.)
//
// Setup (one time, about 5 minutes):
//   1. Open your existing Leads Google Sheet.
//   2. Extensions > Apps Script. Replace the existing Code.gs with this
//      entire file. Save.
//   3. Deploy > Manage deployments > pencil icon > Version: "New version"
//      > Deploy. The /exec URL stays the same.
//   4. In Vercel > Settings > Environment Variables, add:
//        REPORT_WEBHOOK_URL  =  the /exec URL
//      Then: Deployments > latest > Redeploy.
//
// If you ever edit this file, you must Deploy > Manage deployments >
// pencil icon > Version: New version, or the live endpoint keeps running
// the old code. That includes this update: the three new columns below only
// start filling in after you deploy a new version.
//
// Each submission appends, in this order: receivedAt, businessName, name,
// email, phone, role, challenge, placeId, placeAddress, source, page,
// userAgent, socialHandle, postingFrequency, videoHabit.
//
// The last three are new and sit at the END so no existing column moves:
//   socialHandle      the Instagram handle or profile link they typed
//                     (optional, may be blank)
//   postingFrequency  rarely | monthly | weekly | several-weekly | daily
//                     (blank if the form did not send it)
//   videoHabit        none | sometimes | regular
//                     (blank if the form did not send it)
// On a sheet that already has the old 12 headers, the three new header
// cells are added automatically the next time a request arrives. If you
// have put columns of your own to the right of userAgent (columns M, N, O),
// move them further right first, because new data is written there.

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
  // New columns go at the end. Never insert above this line.
  "socialHandle",
  "postingFrequency",
  "videoHabit",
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
      // New values go at the end, in the same order as HEADERS.
      payload.socialHandle || "",
      payload.postingFrequency || "",
      payload.videoHabit || "",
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
  } else {
    addMissingHeaders(sheet);
  }
  return sheet;
}

// An existing sheet has a header row written by an older version of this
// script. Fill in any header cell that is still empty, and nothing else:
// existing headers and data are never overwritten or moved.
// A problem here must never stop the row from being saved, so any error is
// swallowed: the worst case is a missing header label, not a missing lead.
function addMissingHeaders(sheet) {
  try {
    const columns = sheet.getMaxColumns();
    if (columns < HEADERS.length) {
      sheet.insertColumnsAfter(columns, HEADERS.length - columns);
    }
    const current = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    for (let i = 0; i < HEADERS.length; i++) {
      if (String(current[i]).trim() === "") {
        sheet.getRange(1, i + 1).setValue(HEADERS[i]).setFontWeight("bold");
      }
    }
  } catch (_) {
    // Leave the headers as they are.
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
