# CodeX website — GitHub Pages upload

This is a replacement website package for the existing `var_u_codex-training` repository.

## Files
- `index.html` — website structure, instructor profile, course plans and syllabus
- `styles.css` — responsive design and mobile hamburger navigation
- `script.js` — mobile menu, copy-UPI control and certificate lookup interface
- `config.js` — public form and certificate-registry settings
- `assets/codex-hero.png` — existing CodeX hero artwork
- `assets/instructor-sibaji.jpg` — instructor photograph supplied for the profile
- `google-apps-script.gs` — previously prepared Apps Script helper; it is separate from the static site

## Upload to GitHub
1. Open the existing repository `var_u_codex-training`.
2. Choose **Add file → Upload files**.
3. Upload all files inside this folder, including the `assets` folder and both images.
4. Replace files with the same names when GitHub prompts you.
5. Commit directly to the `main` branch.
6. Wait for GitHub Pages to deploy, then refresh the live website with `Ctrl + F5`.

Upload the extracted folder contents, not just the ZIP file.

## Current public details
- Student admission form: https://forms.gle/5FwZUkMJnGCf7vWj6
- Official email: varucodex@gmail.com
- UPI ID: sibajidasdas19@okicici
- Foundation: 3 months, ₹1,000/month (₹3,000 total)
- Comprehensive: 6 months, ₹1,000/month (₹6,000 total)
- Four online classes per month, 2–3 hours each; batch size 5–15 students

The first monthly instalment is payable during registration. Subsequent monthly instalments are due between the 1st and 10th of each course month. Batch confirmation and joining details are shared by email.

## Links not yet connected
The public responder URL for the monthly instalment form was not supplied for this package, so the site does not invent a payment-form link. The certificate lookup is also intentionally marked as not connected until the public Google Apps Script verification endpoint has been deployed and tested.

## Certificate disclosure
CodeX is an independent training initiative. Its own certificates document CodeX course completion and/or practical assessment; they are not government or university accreditation.
