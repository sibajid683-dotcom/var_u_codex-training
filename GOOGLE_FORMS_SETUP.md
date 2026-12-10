# CodeX Google Forms and Sheets notes

## Student admission form
The live website buttons point to the public student admission form:
https://forms.gle/5FwZUkMJnGCf7vWj6

Submission is an enquiry and does not automatically confirm admission.

## Monthly instalment form
A separate monthly instalment form exists, but its public responder URL was not available when this website package was prepared. Once copied from Google Forms, add it to `config.js` as `monthlyPaymentFormUrl` and then add a public-facing link. Use the responder URL, not the editor URL.

## Payment checks
Keep both form response tabs connected to the CodeX register spreadsheet. Verify each UPI transaction in the receiving bank/UPI app before marking it paid. A screenshot or form submission alone is not proof that funds have settled.

## Certificate register
Issue a CodeX certificate only after the stated course-completion and assessment criteria have been met. Add the certificate ID and status to the register, then test the public verification endpoint before enabling live lookup.
