/**
 * Google Apps Script — Strategy Call Lead Capture for A M Pabel | FramEmpire
 *
 * Setup:
 * 1. Open your Google Spreadsheet -> Extensions -> Apps Script.
 * 2. Paste this code into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL (.../exec) and set GOOGLE_SCRIPT_URL in index.html.
 */

const SHEET_NAME = "Leads";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Auto-create header row if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Reference ID",
        "Name",
        "Work Email",
        "Website URL",
        "Campaign Goal",
        "Monthly Ad Budget",
        "Source URL"
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    // Supports URLSearchParams / FormData (e.parameter) and JSON payloads
    let data = (e && e.parameter) ? e.parameter : {};
    if ((!data.name || !data.email) && e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        // Keep e.parameter fallback
      }
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || "Asia/Dhaka",
      "yyyy-MM-dd HH:mm:ss"
    );

    sheet.appendRow([
      timestamp,
      data.refId || "",
      data.name || "",
      data.email || "",
      data.website || "",
      data.goal || "",
      data.budget || "",
      data.source || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", refId: data.refId || "" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "FramEmpire lead capture endpoint is active." }))
    .setMimeType(ContentService.MimeType.JSON);
}
