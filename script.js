document.getElementById('yr').textContent = new Date().getFullYear();

const config = window.CODEX_CONFIG || {};
const formLink = document.getElementById('googleFormLink');
const formStatus = document.getElementById('formStatus');

if (config.googleFormUrl && /^https:\/\/docs\.google\.com\/forms\//.test(config.googleFormUrl)) {
  formLink.href = config.googleFormUrl;
  formLink.target = '_blank';
  formLink.rel = 'noopener noreferrer';
  formLink.textContent = 'Open student enquiry form';
  formStatus.textContent = 'Opens the official CodeX Google Form in a new tab.';
} else {
  formLink.href = 'mailto:varucodex@gmail.com?subject=Please%20send%20me%20the%20CodeX%20admission%20form';
  formLink.textContent = 'Request Google admission form';
  formStatus.textContent = 'The Google Form link will be connected here after the form is created. For now, request it by email.';
}
