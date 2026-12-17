(() => {
  "use strict";

  const STORAGE_KEY = "qiko_calendar_session";
  const DEMO_EMAIL = "demo@qiko.ai";
  const DEMO_PASSWORD = "Admin@123";

  function readSession() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.email !== DEMO_EMAIL || !data.loggedIn) return null;
      return data;
    } catch {
      return null;
    }
  }

  function writeSession(email) {
    const payload = {
      loggedIn: true,
      email,
      at: new Date().toISOString(),
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  function clearSession() {
    sessionStorage.removeItem(STORAGE_KEY);
  }

  function isAuthed() {
    return Boolean(readSession());
  }

  function isGuest() {
    try {
      return new URLSearchParams(location.search).get("g") === "true";
    } catch {
      return false;
    }
  }

  function requireAuth() {
    if (isGuest()) {
      return { loggedIn: false, guest: true, email: "guest" };
    }
    if (isAuthed()) return readSession();
    const page = location.pathname.split("/").pop() || "index.html";
    const next = encodeURIComponent(page + location.search + location.hash);
    location.replace(`login.html?next=${next}`);
    return null;
  }

  function login(email, password) {
    const e = String(email || "").trim().toLowerCase();
    const p = String(password || "");
    if (e !== DEMO_EMAIL.toLowerCase() || p !== DEMO_PASSWORD) {
      return { ok: false, error: "Invalid email or password." };
    }
    writeSession(DEMO_EMAIL);
    return { ok: true, email: DEMO_EMAIL };
  }

  function logout() {
    clearSession();
    location.replace("login.html");
  }

  window.QikoAuth = {
    STORAGE_KEY,
    DEMO_EMAIL,
    readSession,
    isAuthed,
    isGuest,
    requireAuth,
    login,
    logout,
  };
})();
