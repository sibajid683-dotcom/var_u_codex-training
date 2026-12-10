// OPTIONAL FUTURE CERTIFICATE LOOKUP STARTER.
// This is not connected to the website by default. Do not deploy or issue QR certificates
// until you have created and tested a carefully limited public verification register.
// Google Sheet tab: Certificates. Row 1 headers:
// certificateId, learnerName, courseTitle, issueDate, duration, assessment, status
function doGet(e) {
  const id = String((e && e.parameter && e.parameter.id) || '').trim().toUpperCase();
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Certificates');
  if (!sh || !id) {
    return ContentService.createTextOutput(JSON.stringify({ found: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const rows = sh.getDataRange().getDisplayValues();
  if (!rows.length) {
    return ContentService.createTextOutput(JSON.stringify({ found: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  const headers = rows[0];
  const ix = Object.fromEntries(headers.map((v, i) => [v, i]));
  const row = rows.slice(1).find(r => String(r[ix.certificateId] || '').trim().toUpperCase() === id);
  const data = row ? {
    found: true,
    certificateId: row[ix.certificateId],
    learnerName: row[ix.learnerName],
    courseTitle: row[ix.courseTitle],
    issueDate: row[ix.issueDate],
    duration: row[ix.duration],
    assessment: row[ix.assessment],
    status: row[ix.status]
  } : { found: false };
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
