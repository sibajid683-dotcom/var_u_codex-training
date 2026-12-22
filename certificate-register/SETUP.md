# Certificate register setup — var U = "CodeX"

## Files and responsibilities
- `CodeX_Private_Certificate_Register_Template.xlsx` is a starter template. Upload it to your own Google Drive and open it with Google Sheets.
- `Code.gs` is the lookup service. Paste it into Extensions → Apps Script from the Google Sheet.
- The public website uses the deployment URL in `config.js`. Keep it blank until the web app is deployed and tested.

## Prepare the private register
1. Upload the workbook to your Google Drive and open it in Google Sheets.
2. Keep the spreadsheet private. Do not publish the sheet or share it publicly.
3. Keep the sheet tab named `Certificates` and preserve the exact header row.\n4. In Apps Script, select `setupRegister` and click Run once. Authorise it; this stores the spreadsheet ID in Script Properties.\n5. Keep the spreadsheet private.
4. Add only approved/issued records. Set Status to `VALID` only after the certificate is actually issued.
5. Use `PENDING` before issue and `REVOKED` only when a previously issued certificate is withdrawn.
6. Do not add phone numbers, email addresses, payment details or home addresses to the public lookup columns.

## Deploy the lookup service
1. In the Google Sheet, select Extensions → Apps Script.
2. Replace the starter code with the contents of `Code.gs`, then Save.
3. Select Deploy → New deployment → Web app.
4. Set Execute as: Me. Set Who has access: Anyone.
5. Deploy and authorise the script. Copy the Web app URL ending in `/exec`.
6. Put that URL in `certificateVerificationApiUrl` in the repository's `config.js` (keep the quotes).
7. Test a dummy VALID ID, a dummy REVOKED ID and an unknown ID before entering real student records.

## Important security and operational notes
- The sheet itself must remain private; only the Apps Script web app is public.
- The lookup deliberately returns only the student's name, course, issue date, issuer, ID and status.
- Never expose internal notes or assessment details through the public endpoint.
- Keep a private backup of the register.
- A certificate ID must never be reused.
- The site is not connected until the deployment URL is added to `config.js`. Do not claim a certificate is verified before that.

## Current limitation
This first integration provides public verification lookup. Individual PDF creation and QR generation will be automated after the register is deployed and the signature asset is stored securely in the administrator's Drive. The QR on each issued certificate must point to the final public verification URL, not a placeholder.
