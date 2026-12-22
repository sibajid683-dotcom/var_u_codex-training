# Certificate register setup — var U = "CodeX"

## Keep the register private
1. Upload the workbook `CodeX_Private_Certificate_Register_Template.xlsx` to your own Google Drive and open it with Google Sheets.
2. Keep the spreadsheet private. Do not publish the sheet or share it publicly.
3. Keep the sheet tab named `Certificates` and preserve the exact header row.
4. Do not add phone numbers, email addresses, payment details or home addresses to the public-facing fields.

## Connect the Apps Script
1. In the Google Sheet, select **Extensions → Apps Script**.
2. Replace the starter code with the contents of this folder's `Code.gs`, then Save.
3. Select the function **setupRegister** and click **Run** once. Authorise it. This stores the spreadsheet ID in Script Properties.
4. Select **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**. The spreadsheet itself remains private; only the limited lookup endpoint is public.
6. Deploy and authorise the script. Copy the Web app URL ending in `/exec`.
7. Add that URL to `certificateVerificationApiUrl` in the repository's `config.js`.
8. Before real student records, add temporary test rows: `VARU-CX-TEST-VALID` with Status `VALID`, and `VARU-CX-TEST-REVOKED` with Status `REVOKED`. Use an unknown ID such as `VARU-CX-DOES-NOT-EXIST` for the not-found test. Remove both dummy rows after testing.

## Register status rules
- `PENDING`: not issued; must not display as valid.
- `VALID`: approved and issued; public lookup may show valid.
- `REVOKED`: previously issued but withdrawn; public lookup must show revoked.
- `CORRECTED`: not a valid public result; follow the correction policy and issue a corrected record if necessary.

Use unique IDs such as `VARU-CX-2027-0001`. Never reuse an ID.

## Privacy and backups
The public lookup returns only certificate ID, student name, course name, issue date, issuer and status. It does not return internal notes or assessment details. Keep a private backup of the register and limit edit access to the administrator.

## Current implementation boundary
The website lookup code and Apps Script endpoint are prepared, but the service is **not live** until you create the private Google Sheet, run `setupRegister`, deploy the web app and add its URL to `config.js`.

Individual certificate PDF generation and live QR creation are the next implementation stage after the register URL is deployed. QR codes must point to the real website verification URL and must not be generated from placeholder IDs.
