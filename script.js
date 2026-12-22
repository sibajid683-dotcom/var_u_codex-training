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

function codexLookupCertificate(apiUrl, certificateId) {
  return new Promise((resolve, reject) => {
    const callbackName = "__codexCertificateLookup";
    const script = document.createElement("script");
    let finished = false;
    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
    };
    const timer = window.setTimeout(() => {
      if (finished) return;
      finished = true; cleanup(); reject(new Error("Verification request timed out."));
    }, 12000);
    window[callbackName] = data => {
      if (finished) return;
      finished = true; window.clearTimeout(timer); cleanup(); resolve(data);
    };
    script.onerror = () => {
      if (finished) return;
      finished = true; window.clearTimeout(timer); cleanup(); reject(new Error("Verification service could not be reached."));
    };
    const separator = apiUrl.includes("?") ? "&" : "?";
    script.src = apiUrl + separator + "id=" + encodeURIComponent(certificateId) +
      "&callback=" + encodeURIComponent("window." + callbackName);
    document.head.appendChild(script);
  });
}

document.getElementById("verifyForm").addEventListener("submit", async event => {
  event.preventDefault();
  const id = document.getElementById("certificateId").value.trim();
  const result = document.getElementById("verifyResult");
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  if (!id) return;
  if (!config.certificateVerificationApiUrl) {
    result.textContent = "The var U = \"CodeX\" public certificate register is being prepared. Verification is not active yet. Please contact varucodex@gmail.com.";
    return;
  }
  submitButton.disabled = true;
  result.textContent = "Checking the var U = \"CodeX\" certificate register…";
  try {
    const data = await codexLookupCertificate(config.certificateVerificationApiUrl, id);
    if (data.status === "VALID" && data.valid) {
      result.textContent = "VALID CERTIFICATE\\nStudent: " + data.studentName +
        "\\nCourse: " + data.courseName + "\\nIssue date: " + data.issueDate +
        "\\nCertificate ID: " + data.certificateId + '\\nIssuer: var U = "CodeX"';
    } else if (data.status === "REVOKED") {
      result.textContent = "REVOKED CERTIFICATE\\n" + (data.message || "This certificate has been revoked.");
    } else {
      result.textContent = data.message || "No matching valid certificate record was found.";
    }
  } catch (_) {
    result.textContent = "The verification service could not be reached. Please try again later or contact varucodex@gmail.com.";
  } finally {
    submitButton.disabled = false;
  }
});

// Support QR links that open the website with ?certificate=VARU-CX-2027-0001
(() => {
  const params = new URLSearchParams(window.location.search);
  const certificateId = params.get("certificate");
  if (!certificateId) return;
  const input = document.getElementById("certificateId");
  const form = document.getElementById("verifyForm");
  if (!input || !form) return;
  input.value = certificateId.trim();
  form.requestSubmit();
})();


/* Accessible student-benefits overlay */
(() => {
  const overlay = document.getElementById("benefitsOverlay");
  const openButton = document.getElementById("openBenefits");
  const closeButton = document.getElementById("closeBenefits");
  const doneButton = document.getElementById("benefitsDone");
  if (!overlay || !openButton || !closeButton || !doneButton) return;
  let previousFocus = null;
  const close = () => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("benefits-open");
    if (previousFocus) previousFocus.focus();
  };
  openButton.addEventListener("click", () => {
    previousFocus = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("benefits-open");
    closeButton.focus();
  });
  closeButton.addEventListener("click", close);
  doneButton.addEventListener("click", close);
  overlay.querySelectorAll("[data-close-benefits]").forEach(el => el.addEventListener("click", close));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) close();
  });
})();
