(() => {
  "use strict";

  const auth = window.QikoAuth;
  if (!auth) return;

  if (auth.isAuthed()) {
    location.replace("index.html");
    return;
  }

  const form = document.getElementById("login-form");
  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");
  const errorEl = document.getElementById("login-error");

  function showError(msg) {
    errorEl.hidden = false;
    errorEl.textContent = msg;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = auth.login(emailEl.value, passwordEl.value);
    if (!result.ok) {
      showError(result.error);
      passwordEl.focus();
      passwordEl.select();
      return;
    }
    const params = new URLSearchParams(location.search);
    const next = params.get("next");
    let safe = "index.html";
    if (next) {
      try {
        const decoded = decodeURIComponent(next);
        if (/^[A-Za-z0-9._-]+\.html(?:[?#][\s\S]*)?$/.test(decoded)) safe = decoded;
      } catch {
        /* keep default */
      }
    }
    location.replace(safe);
  });
})();
