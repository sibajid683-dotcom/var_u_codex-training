document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
siteNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  siteNav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("copyUpi").addEventListener("click", async () => {
  const button = document.getElementById("copyUpi");
  try { await navigator.clipboard.writeText("sibajidasdas19@okicici"); button.textContent = "Copied!"; }
  catch { button.textContent = "UPI: sibajidasdas19@okicici"; }
});
const config = window.CODEX_CONFIG || {};
document.getElementById("verifyForm").addEventListener("submit", async event => {
  event.preventDefault(); const id = document.getElementById("certificateId").value.trim();
  const result = document.getElementById("verifyResult"); if (!id) return;
  if (!config.certificateVerificationApiUrl) { result.textContent = "The CodeX public verification register is not connected yet. Please contact varucodex@gmail.com to check this certificate record."; return; }
  result.textContent = "Checking the CodeX register…";
  try { const response = await fetch(config.certificateVerificationApiUrl + "?id=" + encodeURIComponent(id)); if (!response.ok) throw new Error(); const data = await response.json(); result.textContent = data.message || (data.valid ? "Certificate record found." : "No matching certificate record was found."); }
  catch { result.textContent = "The verification service could not be reached. Please contact varucodex@gmail.com."; }
});
