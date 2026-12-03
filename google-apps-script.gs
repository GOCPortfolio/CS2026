/**
 * RSVP + QR check-in backend for the I.B & GOGO invitation.
 * Paste into Extensions > Apps Script of a Google Sheet, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). After ANY change, Deploy > Manage deployments > Edit > New version.
 */
const SHEET_NAME = "RSVPs";
const CHECKIN_KEY = "CHANGE-ME-2026";   // <-- choose a secret word; staff type it once on the check-in page
const HEADERS = ["Timestamp", "Code", "Name", "Phone", "Attending", "Guests", "Message", "Invited as", "Checked in"];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold"); }
  return sh;
}
function clean_(v, max) {
  let s = String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max || 300);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;      // stop formula injection
  return s;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sh = getSheet_();
    const row = sh.getLastRow() + 1;
    sh.getRange(row, 4).setNumberFormat("@");   // keep leading zeros in phone numbers
    sh.getRange(row, 1, 1, HEADERS.length).setValues([[
      new Date(), clean_(d.code, 20).toUpperCase(), clean_(d.name, 80), clean_(d.phone, 30),
      d.attending === "yes" ? "Yes" : "No", d.attending === "yes" ? Math.max(1, Math.min(20, parseInt(d.guests, 10) || 1)) : 0,
      clean_(d.message, 500), clean_(d.invitedAs, 60), ""
    ]]);
    return json_({ ok: true });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}

/** GET ?action=verify&code=CS26-XXXX-XXXX&key=SECRET[&mark=1]  -> check a QR pass (mark=1 admits the guest) */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action !== "verify") return ContentService.createTextOutput("RSVP service is running.");
  if (p.key !== CHECKIN_KEY) return json_({ ok: false, status: "badkey" });
  const code = String(p.code || "").trim().toUpperCase();
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = getSheet_(), last = sh.getLastRow();
    if (last < 2 || !code) return json_({ ok: true, status: "notfound" });
    const vals = sh.getRange(2, 1, last - 1, HEADERS.length).getValues();
    for (let i = 0; i < vals.length; i++) {
      if (String(vals[i][1]).toUpperCase() === code) {
        const r = i + 2, already = vals[i][8];
        const out = { ok: true, name: vals[i][2], guests: vals[i][5], attending: vals[i][4] };
        if (already) return json_(Object.assign(out, { status: "already", checkedIn: String(already) }));
        if (p.mark === "1") { const t = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss"); sh.getRange(r, 9).setValue(t); return json_(Object.assign(out, { status: "admitted", checkedIn: t })); }
        return json_(Object.assign(out, { status: "valid" }));
      }
    }
    return json_({ ok: true, status: "notfound" });
  } finally { lock.releaseLock(); }
}
