# CodeX free website starter

Brand: `var U = "CodeX"`  
Formal issuer: `CodeX – Independent Training Initiative`  
Founder & instructor: `Sibaji Das`

## Publish free with GitHub Pages
1. Create/sign in to GitHub.
2. Create a **public** repository named `codex-training` (or another name).
3. Upload every file and the `assets` folder from this package to the repository root.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
6. GitHub will display the actual public URL after deployment. Use only that URL; do not guess it.
7. Replace the contact placeholders in `index.html` before publishing.

## Connect certificate verification
The website is intentionally not connected to a certificate registry yet. Do not issue QR certificates until this setup is completed and tested.
1. Create a Google Sheet with a tab named `Certificates`.
2. Row 1 must contain these headers exactly: `certificateId`, `learnerName`, `courseTitle`, `issueDate`, `duration`, `assessment`, `status`.
3. Add only real issued certificates. Use status `Valid`, `Revoked` or `Superseded`.
4. In the Sheet choose **Extensions → Apps Script** and paste `google-apps-script.gs`.
5. Deploy → New deployment → Web app. Execute as **Me**; access **Anyone**. Understand that this makes the lookup endpoint public. Put only public verification fields in the sheet.
6. Copy the exact deployed Web App URL into `config.js` as `verificationApiUrl`.
7. Upload the updated `config.js` to GitHub and wait for redeployment.
8. Test a valid ID, an unknown ID, and revoked/superseded records before printing any QR codes.

## Privacy and security
- Never publish phone, email, address, date of birth, payment data, identity documents or private marks in the public register.
- Restrict Sheet editing to the issuer; use two-factor authentication and keep a separate private backup.
- This starter is a public read-only lookup. It does not include a secure admin portal, rate limiting or tamper-proof audit logs. For a larger operation, use a proper authenticated backend/database.
- Generate QR codes only after the website and verification endpoint are live and tested. QR should point to the actual public verification page with the certificate ID.

## Operating checklist
Publish the actual syllabus, learning outcomes, prerequisites, dates, instructional hours, total fee, payment terms, cancellation/withdrawal and refund policy before taking payment. Give receipts. Maintain enrolment, attendance, assessment, completion and refund records. Certificates must accurately describe what the learner completed and passed. Never claim government, UGC, AICTE, NSDC or university accreditation unless written approval exists.

## Legal and tax checks for West Bengal
This is a technical starter, not a legal opinion. Before regular paid enrolment, confirm with a West Bengal CA/CS or local lawyer whether your activity requires municipal Certificate of Enlistment/trade licence, Shops & Establishments registration, professional tax enrolment or other local permissions. GST registration is generally threshold-based for services, but education exemptions and online-service classification are fact-specific. Report course income under the correct income-tax head and keep accounts/receipts.
