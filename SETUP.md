# CodeX website – update and publishing notes

Brand: `var U = "CodeX"`  
Founder & independent instructor: `Sibaji Das`  
Official email: `varucodex@gmail.com`  
Website hosting: GitHub Pages (free public static hosting)

## Website contents
- Updated homepage and instructor information
- 3-month Foundation course with full monthly / class-wise syllabus
- 6-month Comprehensive course with full monthly / class-wise syllabus
- Current fees: ₹1,000 per month; ₹3,000 for 3 months; ₹6,000 for 6 months
- Online format: four live classes per month, 2–3 hours per class, batches of 5–15
- Email contact links
- Google Form enquiry button, ready for the real responder URL
- Certificate status disclosure; the live verification registry is not active yet

## Upload updated files to the existing GitHub repository
1. Extract the ZIP on your computer.
2. Open the existing repository `var_u_codex-training` on GitHub and make sure the branch is `main`.
3. Open **Add file → Upload files**.
4. Upload the updated files from this folder: `index.html`, `styles.css`, `script.js`, `config.js`, `SETUP.md`, and `GOOGLE_FORMS_SETUP.md`.
5. Do not delete or replace the existing `assets/codex-hero.png`; it is already in the repository. If GitHub upload asks to replace files with the same names, confirm the replacements for the updated files only.
6. Commit directly to `main` with message `Update CodeX courses and admissions information`.
7. Wait for GitHub Pages to redeploy and refresh the live site.

The `assets/codex-hero.png` file is included in this ZIP as a backup. If uploading the entire extracted folder, it may be uploaded to the existing `assets` folder too; keep the path exactly `assets/codex-hero.png`.

## Connect Google Forms
Follow `GOOGLE_FORMS_SETUP.md`. The website cannot receive Google Form responses until you create the form under the CodeX Google account and paste its public responder URL into `config.js`.

## Certificate verification
The certificate verification registry is not active. Do not issue QR-enabled certificates or represent online verification as operational until a certificate register and verification service have been configured and tested.

## Important public representation
CodeX is an independent training initiative. Do not claim university, UGC, AICTE, NSDC, government or other institutional affiliation/accreditation unless a formal written arrangement authorises that exact claim. If an organisation collaboration is later confirmed, update the website only with the organisation's written approval and accurate issuer/assessment details.

## Privacy and student data
Keep student enquiry responses in the account's private Google Forms / Sheets workspace. Do not publish names, phone numbers, email addresses, payment information, identity documents or private assessment records in the public GitHub repository. Restrict access to the form response spreadsheet to authorised people.
