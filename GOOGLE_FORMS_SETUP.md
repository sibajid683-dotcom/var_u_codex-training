# Connect a Google Form to the CodeX website

The website is configured to use a Google Form, but the actual form URL must be created in the CodeX Google account and added to `config.js`.

## Create the form
1. Sign in to `varucodex@gmail.com`.
2. Open https://forms.google.com and create a Blank form.
3. Title: `CodeX – Student Course Enquiry Form`.
4. Description: `Submit this form to enquire about CodeX online training. Submission is an enquiry only and does not confirm admission or require payment. CodeX will contact you by email with batch availability and enrolment details.`
5. Add these questions:
   - Full name (Short answer, required)
   - Email address (Short answer, required; enable response validation if desired)
   - Contact number (Short answer, optional)
   - Current educational qualification (Short answer, required)
   - Course interested in (Multiple choice, required): 3-month Foundation; 6-month Comprehensive
   - Preferred batch / suitable class timing (Paragraph, optional)
   - What do you want to learn from CodeX? (Paragraph, optional)
   - Consent checkbox (required): `I understand that this is an enquiry only. Admission is confirmed separately by CodeX. I agree that CodeX may contact me about this enquiry.`
6. In Settings, collect only the information needed to respond. Do not request identity documents, passwords, payment-card details or sensitive personal information.
7. Use Preview to test the form. Then use Send / Publish and copy the responder link (not the edit link).

## Add the form link to the website
1. Open `config.js` in the GitHub repository.
2. Replace the empty value for `googleFormUrl` with the copied responder URL, keeping the quotation marks. Example:
   `googleFormUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform"`
3. Save / commit the change to the `main` branch.
4. Wait for GitHub Pages to redeploy, then test the `Open student enquiry form` button on the live website.

Until the URL is connected, the website button opens an email requesting the Google Form link. This is intentional; it does not pretend that a form exists.
