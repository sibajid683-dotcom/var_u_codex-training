(() => {
  const config = window.CODEX_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const id = (params.get("certificate") || params.get("id") || "").trim();
  const card = document.getElementById("recordCard");
  const pill = document.getElementById("statusPill");
  const state = document.getElementById("recordState");
  const holder = document.getElementById("holderPanel");
  const statusDescription = document.getElementById("statusDescription");

  const setState = (kind, title, detail, pillText) => {
    card.classList.remove("is-revoked","is-error","is-notfound");
    if (kind === "revoked") card.classList.add("is-revoked");
    if (kind === "error") card.classList.add("is-error");
    if (kind === "notfound") card.classList.add("is-notfound");
    pill.className = "status-pill status-" + (kind === "valid" ? "valid" : kind === "revoked" || kind === "error" ? "error" : kind === "notfound" ? "notfound" : "checking");
    pill.textContent = pillText;
    state.innerHTML = '<div class="state-symbol" aria-hidden="true">' +
      (kind === "valid" ? "✓" : kind === "revoked" || kind === "error" ? "!" : "⌕") +
      '</div><h1></h1><p></p>';
    state.querySelector("h1").textContent = title;
    state.querySelector("p").textContent = detail;
    statusDescription.textContent = detail;
    statusDescription.style.color = "";
  };

  const lookup = (apiUrl, certificateId) => new Promise((resolve,reject) => {
    const callbackName = "__codexCertificateRecord";
    const script = document.createElement("script");
    let done = false;
    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
    };
    const timer = window.setTimeout(() => {
      if (done) return; done = true; cleanup(); reject(new Error("Request timed out."));
    }, 15000);
    window[callbackName] = data => {
      if (done) return; done = true; window.clearTimeout(timer); cleanup(); resolve(data);
    };
    script.onerror = () => {
      if (done) return; done = true; window.clearTimeout(timer); cleanup(); reject(new Error("Verification service unavailable."));
    };
    script.src = apiUrl + (apiUrl.includes("?") ? "&" : "?") +
      "id=" + encodeURIComponent(certificateId) + "&callback=" + callbackName;
    document.head.appendChild(script);
  });

  if (!id) {
    setState("notfound","Certificate ID missing","Open this page from the certificate search form or scan a certificate QR code.","ID REQUIRED");
    return;
  }

  document.title = "Certificate " + id + " | var U = \"CodeX\"";
  if (!config.certificateVerificationApiUrl) {
    setState("error","Verification unavailable","The certificate register connection is not configured. Please contact varucodex@gmail.com.","SERVICE ERROR");
    return;
  }

  lookup(config.certificateVerificationApiUrl,id).then(data => {
    if (data.status === "VALID" && data.valid === true && data.found === true) {
      pill.className = "status-pill status-valid";
      pill.textContent = "Verified";
      state.innerHTML = '<div class="state-symbol" aria-hidden="true">✓</div><h1>Certificate Verified</h1><p>OFFICIAL CERTIFICATE RECORD</p>';
      holder.hidden = false;
      document.getElementById("studentName").textContent = data.studentName || "—";
      document.getElementById("certificateId").textContent = data.certificateId || id;
      document.getElementById("courseName").textContent = data.courseName || "—";
      const course = String(data.courseName || "").toLowerCase();
      document.getElementById("courseDuration").textContent =
        course.includes("foundation") ? "3 months" :
        course.includes("comprehensive") ? "6 months" : "As recorded by issuer";
      document.getElementById("issueDate").textContent = data.issueDate || "—";
      statusDescription.textContent = "✓  Valid certificate record";
      statusDescription.style.color = "var(--green)";
    } else if (data.status === "REVOKED") {
      setState("revoked","Certificate Revoked","This certificate record has been revoked. Contact varucodex@gmail.com for clarification.","Revoked");
      if (data.found) {
        holder.hidden = false;
        document.getElementById("studentName").textContent = data.studentName || "—";
        document.getElementById("certificateId").textContent = data.certificateId || id;
        document.getElementById("courseName").textContent = data.courseName || "—";
        document.getElementById("courseDuration").textContent = "—";
        document.getElementById("issueDate").textContent = data.issueDate || "—";
      }
    } else if (data.status === "NOT_FOUND") {
      setState("notfound","No Certificate Found","No matching certificate record was found in the var U = \"CodeX\" register.","Not found");
    } else {
      setState("error","Unable to verify certificate",data.message || "The record could not be verified. Please contact varucodex@gmail.com.","Unable to verify");
    }
  }).catch(() => {
    setState("error","Verification service unavailable","The certificate register could not be reached. Please try again later or contact varucodex@gmail.com.","Service error");
  });

  document.getElementById("copyRecordLink").addEventListener("click", async () => {
    const button = document.getElementById("copyRecordLink");
    try {
      await navigator.clipboard.writeText(window.location.href);
      button.textContent = "Verification link copied";
    } catch (_) {
      button.textContent = "Copy unavailable in this browser";
    }
  });
})();