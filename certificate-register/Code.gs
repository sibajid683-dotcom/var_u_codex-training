/**
 * Private certificate lookup for var U = "CodeX".
 * Required sheet: Certificates
 * Required headers: Certificate ID, Student Full Name, Course Name,
 * Course Duration, Completion Date, Issue Date, Status, Assessment Result, Internal Notes
 *
 * Public endpoint returns only certificate ID, student name, course, issue date,
 * issuer and status. Keep the spreadsheet private.
 */
function setupRegister() {
  // Standalone Apps Script: connect explicitly to the private CodeX register.
  const spreadsheetId = "1cuXOFmxOy7uAebvOwByC2ZYW1DedoHP0";
  const ss = SpreadsheetApp.openById(spreadsheetId);
  const sheet = ss.getSheetByName("Certificates");
  if (!sheet) throw new Error('The spreadsheet was opened, but the "Certificates" tab was not found.');
  PropertiesService.getScriptProperties().setProperty("CODEX_REGISTER_SPREADSHEET_ID", ss.getId());
  return 'Register connected: ' + ss.getName();
}

function doGet(e) {
  const id = String((e && e.parameter && e.parameter.id) || "").trim().toUpperCase();
  const callback = String((e && e.parameter && e.parameter.callback) || "");
  const result = lookupCertificate_(id);
  const payload = JSON.stringify(result);

  // JSONP is used by the static GitHub Pages site to avoid cross-origin fetch restrictions.
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$\.]{0,80}$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + payload + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(payload)
    .setMimeType(ContentService.MimeType.JSON);
}

function lookupCertificate_(id) {
  if (!id) return { found: false, status: "NOT_FOUND", valid: false, message: "Enter a certificate ID." };

  const spreadsheetId = PropertiesService.getScriptProperties().getProperty("CODEX_REGISTER_SPREADSHEET_ID");
  if (!spreadsheetId) {
    return { found: false, status: "SERVICE_ERROR", valid: false, message: "Register setup has not been completed." };
  }

  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName("Certificates");
  if (!sheet) {
    return { found: false, status: "SERVICE_ERROR", valid: false, message: "Certificate register is not configured." };
  }

  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) {
    return { found: false, status: "NOT_FOUND", valid: false, message: "No certificate record was found." };
  }

  const headers = values[0].map(h => String(h).trim().toLowerCase());
  const col = name => headers.indexOf(name.toLowerCase());
  const idCol = col("Certificate ID");
  const nameCol = col("Student Full Name");
  const courseCol = col("Course Name");
  const issueCol = col("Issue Date");
  const statusCol = col("Status");

  if ([idCol, nameCol, courseCol, issueCol, statusCol].some(i => i < 0)) {
    return { found: false, status: "SERVICE_ERROR", valid: false, message: "Certificate register headers are incomplete." };
  }

  for (let r = 1; r < values.length; r++) {
    if (String(values[r][idCol]).trim().toUpperCase() !== id) continue;
    const status = String(values[r][statusCol]).trim().toUpperCase();
    const record = {
      found: true,
      certificateId: String(values[r][idCol]).trim(),
      studentName: String(values[r][nameCol]).trim(),
      courseName: String(values[r][courseCol]).trim(),
      issueDate: String(values[r][issueCol]).trim(),
      issuer: 'var U = "CodeX"',
      status: status
    };

    if (status === "VALID") {
      record.valid = true;
      record.message = 'This certificate is valid and is recorded as issued by var U = "CodeX".';
    } else if (status === "REVOKED") {
      record.valid = false;
      record.message = "This certificate has been revoked. Contact varucodex@gmail.com for clarification.";
    } else if (status === "PENDING") {
      record.valid = false;
      record.message = "This certificate record is pending and has not been issued as valid.";
    } else {
      record.valid = false;
      record.message = "This record is not currently verifiable as a valid certificate.";
    }
    return record;
  }

  return { found: false, status: "NOT_FOUND", valid: false, message: "No matching certificate record was found." };
}
