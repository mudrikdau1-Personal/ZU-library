/* ============================================================
   settings.js — Admin settings (with live camera capture)
   Storage keys:
     zu_admin_session   -> { email, name, avatar, signedInAt }
     zu_admin_password  -> current demo password (default "admin123")
     zu_admin_prefs     -> { lang, theme, notifMessages, notifBooks, notifWeekly }
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var SESSION_KEY = "zu_admin_session";
  var PASSWORD_KEY = "zu_admin_password";
  var PREFS_KEY = "zu_admin_prefs";
  var DEFAULT_PASSWORD = "admin123";

  function t(key) { return window.Language ? window.Language.t(key) : key; }
  function getLang() { return window.Language && window.Language.get ? window.Language.get() : "en"; }
  function toast(msg, kind, ms) {
    if (window.App && window.App.toast) window.App.toast(msg, kind || "success", ms || 1600);
  }

  /* ---------- STATE ---------- */
  var session = null;
  var prefs = null;
  var cameraStream = null;
  var cameraOpen = false;

  /* ---------- STORAGE ---------- */
  function loadSession() {
    session = window.Storage.get(SESSION_KEY, null);
    if (!session || !session.email) return false;
    if (!session.signedInAt) session.signedInAt = new Date().toISOString();
    if (!session.name) session.name = "Library Admin";
    if (typeof session.avatar === "undefined") session.avatar = null;
    return true;
  }
  function saveSession() { window.Storage.set(SESSION_KEY, session); }

  function loadPrefs() {
    prefs = window.Storage.get(PREFS_KEY, null);
    if (!prefs || typeof prefs !== "object") prefs = {};
    if (typeof prefs.lang === "undefined") prefs.lang = getLang();
    if (typeof prefs.theme === "undefined") prefs.theme = document.documentElement.getAttribute("data-theme") || "light";
    if (typeof prefs.notifMessages === "undefined") prefs.notifMessages = true;
    if (typeof prefs.notifBooks === "undefined") prefs.notifBooks = true;
    if (typeof prefs.notifWeekly === "undefined") prefs.notifWeekly = false;
    window.Storage.set(PREFS_KEY, prefs);
  }
  function savePrefs() { window.Storage.set(PREFS_KEY, prefs); }

  /* ---------- HELPERS ---------- */
  function initials(name) {
    var parts = String(name || "A").trim().split(/\s+/);
    return ((parts[0] && parts[0].charAt(0)) || "A").toUpperCase() +
           ((parts[1] && parts[1].charAt(0)) || "").toUpperCase();
  }
  function formatDate(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "—";
    try {
      return d.toLocaleDateString(getLang() === "sw" ? "sw-TZ" : "en-GB", {
        day: "2-digit", month: "long", year: "numeric"
      });
    } catch (e) { return d.toDateString(); }
  }

  /* ---------- AVATAR ---------- */
  function paintAvatar() {
    var img = qs("#avatarImg");
    var letter = qs("#avatarLetter");
    if (!img || !letter) return;
    if (session.avatar) {
      img.src = session.avatar;
      img.hidden = false;
      letter.hidden = true;
    } else {
      img.src = "";
      img.hidden = true;
      letter.hidden = false;
      letter.textContent = initials(session.name).charAt(0);
    }
  }
  function paintUserMeta() {
    var name = qs("#setName");
    var email = qs("#setEmail");
    var since = qs("#setMemberSince");
    if (name) name.value = session.name || "";
    if (email) email.value = session.email || "";
    if (since) since.textContent = formatDate(session.signedInAt);
  }
  function paintTopbarUser() {
    var emailEl = qs("#dashUserEmail");
    var avatarEl = qs("#dashUserAvatar");
    if (emailEl) emailEl.textContent = session.email;
    if (avatarEl) {
      if (session.avatar) {
        avatarEl.innerHTML = "";
        avatarEl.style.padding = "0";
        avatarEl.style.overflow = "hidden";
        var img = document.createElement("img");
        img.src = session.avatar;
        img.alt = "";
        img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
        avatarEl.appendChild(img);
      } else {
        avatarEl.textContent = (session.name || session.email || "A").charAt(0).toUpperCase();
      }
    }
  }

  function saveName() {
    var nameEl = qs("#setName");
    if (!nameEl) return;
    var v = nameEl.value.trim();
    if (!v) { toast(t("settings.nameRequired"), "warning", 1800); nameEl.focus(); return; }
    if (v.length > 80) v = v.slice(0, 80);
    session.name = v;
    saveSession();
    paintAvatar();
    paintTopbarUser();
    toast(t("settings.nameSaved"), "success", 1400);
  }

  function applyImageSource(imgElement, onDone) {
    var max = 300;
    var w = imgElement.width, h = imgElement.height;
    if (w > max || h > max) {
      if (w > h) { h = Math.round(h * max / w); w = max; }
      else       { w = Math.round(w * max / h); h = max; }
    }
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(imgElement, 0, 0, w, h);
    session.avatar = c.toDataURL("image/jpeg", 0.85);
    saveSession();
    paintAvatar();
    paintTopbarUser();
    if (onDone) onDone();
    toast(t("settings.photoSaved"), "success", 1400);
  }

  /* ---------- UPLOAD PHOTO ---------- */
  function handleUploadedFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { toast(t("settings.onlyImages"), "warning", 2000); return; }
    if (file.size > 4 * 1024 * 1024) { toast(t("settings.avatarTooLarge"), "warning", 2200); return; }
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () { applyImageSource(img); };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
  function clearAvatar() {
    session.avatar = null;
    saveSession();
    paintAvatar();
    paintTopbarUser();
    toast(t("settings.photoRemoved"), "success", 1400);
  }

  /* ============================================================
     LIVE CAMERA CAPTURE
     ============================================================ */
  function supportsCamera() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }

  function openCamera() {
    var modal = qs("#setCamera");
    var video = qs("#cameraVideo");
    var placeholder = qs("#cameraPlaceholder");
    var errorEl = qs("#cameraError");
    var captureBtn = qs("#cameraCapture");
    if (!modal || !video || !placeholder || !errorEl || !captureBtn) return;

    if (!supportsCamera()) {
      openCameraError(t("settings.cameraUnsupported"));
      return;
    }

    cameraOpen = true;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    placeholder.hidden = false;
    errorEl.hidden = true;
    captureBtn.disabled = true;

    var constraints = {
      audio: false,
      video: {
        facingMode: "user",
        width:  { ideal: 640 },
        height: { ideal: 480 }
      }
    };

    navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
      cameraStream = stream;
      video.srcObject = stream;
      video.play().catch(function () {});
      placeholder.hidden = true;
      captureBtn.disabled = false;
      captureBtn.focus();
    }).catch(function (err) {
      var msg = t("settings.cameraDenied");
      if (err && err.name === "NotFoundError") msg = t("settings.cameraNotFound");
      if (err && err.name === "NotReadableError") msg = t("settings.cameraBusy");
      if (err && err.name === "SecurityError") msg = t("settings.cameraInsecure");
      openCameraError(msg);
    });
  }

  function openCameraError(msg) {
    var modal = qs("#setCamera");
    var errorEl = qs("#cameraError");
    var placeholder = qs("#cameraPlaceholder");
    var captureBtn = qs("#cameraCapture");
    if (!modal) { toast(msg, "warning", 2600); return; }
    cameraOpen = true;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (placeholder) placeholder.hidden = false;
    if (errorEl) { errorEl.textContent = msg; errorEl.hidden = false; }
    if (captureBtn) captureBtn.disabled = true;
  }

  function closeCamera() {
    var modal = qs("#setCamera");
    var video = qs("#cameraVideo");
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (tr) { try { tr.stop(); } catch (e) {} });
      cameraStream = null;
    }
    if (video) video.srcObject = null;
    if (modal) {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
    cameraOpen = false;
  }

  function capturePhoto() {
    var video = qs("#cameraVideo");
    if (!video || !video.videoWidth) return;
    var w = video.videoWidth;
    var h = video.videoHeight;
    var size = Math.min(w, h);
    var sx = (w - size) / 2;
    var sy = (h - size) / 2;

    var canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 400;
    var ctx = canvas.getContext("2d");
    ctx.translate(400, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, size, size, 0, 0, 400, 400);

    var img = new Image();
    img.onload = function () {
      applyImageSource(img, closeCamera);
    };
    img.src = canvas.toDataURL("image/jpeg", 0.9);
  }

  /* ---------- PASSWORD ---------- */
  function getStoredPassword() {
    var p = window.Storage.get(PASSWORD_KEY, null);
    if (!p) { window.Storage.set(PASSWORD_KEY, DEFAULT_PASSWORD); return DEFAULT_PASSWORD; }
    return p;
  }
  function ratePassword(v) {
    if (!v) return { level: "empty", label: t("settings.pwStrengthEmpty") };
    var score = 0;
    if (v.length >= 8) score++;
    if (v.length >= 12) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    if (score <= 2) return { level: "weak", label: t("settings.pwStrengthWeak") };
    if (score === 3 || score === 4) return { level: "medium", label: t("settings.pwStrengthMedium") };
    return { level: "strong", label: t("settings.pwStrengthStrong") };
  }
  function updatePasswordStrength() {
    var el = qs("#pwNew");
    var bar = qs("#pwStrengthBar");
    var label = qs("#pwStrengthLabel");
    if (!el || !bar || !label) return;
    var r = ratePassword(el.value);
    bar.removeAttribute("data-level");
    if (r.level === "weak")   bar.setAttribute("data-level", "weak");
    if (r.level === "medium") bar.setAttribute("data-level", "medium");
    if (r.level === "strong") bar.setAttribute("data-level", "strong");
    if (r.level === "empty")  bar.style.width = "0";
    label.textContent = r.label;
  }
  function submitPassword(e) {
    e.preventDefault();
    var current = qs("#pwCurrent");
    var next = qs("#pwNew");
    var confirm = qs("#pwConfirm");
    if (!current || !next || !confirm) return;
    var stored = getStoredPassword();
    if (current.value !== stored) { toast(t("settings.pwWrongCurrent"), "warning", 2000); current.focus(); return; }
    if (next.value.length < 8) { toast(t("settings.pwTooShort"), "warning", 2000); next.focus(); return; }
    if (next.value !== confirm.value) { toast(t("settings.pwMismatch"), "warning", 2000); confirm.focus(); return; }
    window.Storage.set(PASSWORD_KEY, next.value);
    current.value = ""; next.value = ""; confirm.value = "";
    updatePasswordStrength();
    toast(t("settings.pwSaved"), "success", 1600);
  }
  function togglePw(fieldId) {
    var el = qs("#" + fieldId);
    if (!el) return;
    el.type = el.type === "password" ? "text" : "password";
  }

  /* ---------- PREFERENCES ---------- */
  function paintPrefs() {
    qsa("[data-pref-lang]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-pref-lang") === prefs.lang);
    });
    qsa("[data-pref-theme]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-pref-theme") === prefs.theme);
    });
    qsa("[data-notif]").forEach(function (b) {
      var key = b.getAttribute("data-notif");
      var map = { messages: prefs.notifMessages, books: prefs.notifBooks, weekly: prefs.notifWeekly };
      b.setAttribute("aria-checked", String(!!map[key]));
    });
  }
  function setLang(lang) {
    prefs.lang = lang; savePrefs(); paintPrefs();
    if (window.Language) window.Language.set(lang);
    toast(t("settings.prefLangSaved"), "success", 1400);
  }
  function setTheme(theme) {
    prefs.theme = theme; savePrefs(); paintPrefs();
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("zu_theme", theme); } catch (e) {}
    toast(t("settings.prefThemeSaved"), "success", 1400);
  }
  function toggleNotif(btn) {
    var key = btn.getAttribute("data-notif");
    var map = { messages: "notifMessages", books: "notifBooks", weekly: "notifWeekly" };
    var k = map[key];
    if (!k) return;
    prefs[k] = !prefs[k];
    savePrefs(); paintPrefs();
    toast(t("settings.notifSaved"), "success", 1200);
  }

  /* ---------- DANGER ZONE ---------- */
  var confirmAction = null;
  function openConfirm(action) {
    confirmAction = action;
    var dlg = qs("#setConfirm");
    if (!dlg) return;
    var title = qs("#setConfirmTitle");
    var desc = qs("#setConfirmDesc");
    var yes = qs("#setConfirmYes");
    if (action === "reset") {
      if (title) title.textContent = t("settings.confirmResetTitle");
      if (desc) desc.textContent = t("settings.confirmResetDesc");
      if (yes) yes.textContent = t("settings.confirmResetYes");
    } else if (action === "signout") {
      if (title) title.textContent = t("settings.confirmSignoutTitle");
      if (desc) desc.textContent = t("settings.confirmSignoutDesc");
      if (yes) yes.textContent = t("settings.confirmSignoutYes");
    }
    dlg.hidden = false;
    dlg.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeConfirm() {
    var dlg = qs("#setConfirm");
    if (!dlg) return;
    dlg.hidden = true;
    dlg.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    confirmAction = null;
  }
  function doConfirm() {
    if (confirmAction === "reset") {
      window.Storage.remove("zu_books");
      window.Storage.remove("zu_contact_messages");
      closeConfirm();
      toast(t("settings.resetDone"), "success", 2000);
    } else if (confirmAction === "signout") {
      window.Storage.remove(SESSION_KEY);
      closeConfirm();
      setTimeout(function () { window.location.href = "login.html"; }, 300);
    }
  }

  /* ---------- CLOCK ---------- */
  function initClock() {
    var timeEl = qs("#dashClockTime");
    var dateEl = qs("#dashClockDate");
    if (!timeEl || !dateEl) return;
    function pad(n) { return String(n).padStart(2, "0"); }
    function tick() {
      var d = new Date();
      timeEl.textContent = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
      try {
        dateEl.textContent = d.toLocaleDateString(getLang() === "sw" ? "sw-TZ" : "en-GB", {
          day: "2-digit", month: "short", year: "numeric"
        });
      } catch (e) { dateEl.textContent = d.toDateString(); }
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- BADGE ---------- */
  function updateMsgBadge() {
    var msgs = window.Storage.get("zu_contact_messages", []);
    if (!Array.isArray(msgs)) msgs = [];
    var unread = msgs.filter(function (m) { return !m.read; }).length;
    var badge = document.getElementById("msgBadge");
    if (!badge) return;
    if (unread > 0) { badge.hidden = false; badge.textContent = unread; }
    else { badge.hidden = true; }
  }

  /* ---------- BIND ---------- */
  function bind() {
    /* Name */
    var saveNameBtn = qs("#saveNameBtn");
    if (saveNameBtn) saveNameBtn.addEventListener("click", saveName);
    var nameEl = qs("#setName");
    if (nameEl) nameEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); saveName(); }
    });

    /* Avatar — upload */
    var avatarInput = qs("#avatarInput");
    var uploadBtn = qs("#avatarUploadBtn");
    var editBtn = qs("#avatarEditBtn");
    var removeBtn = qs("#avatarRemoveBtn");

    function triggerUpload() {
      if (!avatarInput) return;
      avatarInput.value = "";
      avatarInput.click();
    }
    if (uploadBtn) uploadBtn.addEventListener("click", triggerUpload);
    if (editBtn) editBtn.addEventListener("click", triggerUpload);
    if (removeBtn) removeBtn.addEventListener("click", clearAvatar);
    if (avatarInput) avatarInput.addEventListener("change", function () {
      if (avatarInput.files && avatarInput.files[0]) handleUploadedFile(avatarInput.files[0]);
    });

    /* Avatar — camera */
    var takeBtn = qs("#avatarTakeBtn");
    if (takeBtn) takeBtn.addEventListener("click", openCamera);

    qsa("[data-camera-close]").forEach(function (el) {
      el.addEventListener("click", closeCamera);
    });
    var captureBtn = qs("#cameraCapture");
    if (captureBtn) captureBtn.addEventListener("click", capturePhoto);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && cameraOpen) closeCamera();
    });

    /* Password */
    var pwForm = qs("#passwordForm");
    if (pwForm) pwForm.addEventListener("submit", submitPassword);
    var pwNew = qs("#pwNew");
    if (pwNew) pwNew.addEventListener("input", updatePasswordStrength);
    qsa("[data-pw-toggle]").forEach(function (b) {
      b.addEventListener("click", function () { togglePw(b.getAttribute("data-pw-toggle")); });
    });

    /* Preferences */
    qsa("[data-pref-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-pref-lang")); });
    });
    qsa("[data-pref-theme]").forEach(function (b) {
      b.addEventListener("click", function () { setTheme(b.getAttribute("data-pref-theme")); });
    });
    qsa("[data-notif]").forEach(function (b) {
      b.addEventListener("click", function () { toggleNotif(b); });
    });

    /* Danger zone */
    var resetBtn = qs("#resetDataBtn");
    if (resetBtn) resetBtn.addEventListener("click", function () { openConfirm("reset"); });
    var signoutAll = qs("#signoutAllBtn");
    if (signoutAll) signoutAll.addEventListener("click", function () {
      window.location.href = "signout.html?everywhere=1";
    });
    qsa("[data-confirm-cancel]").forEach(function (el) {
      el.addEventListener("click", closeConfirm);
    });
    var yes = qs("#setConfirmYes");
    if (yes) yes.addEventListener("click", doConfirm);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeConfirm();
    });

    /* Sign out */
    var logoutBtn = qs("#logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", function () {
      window.Storage.remove(SESSION_KEY);
      window.location.href = "login.html";
    });

    /* Release camera if the tab/window closes */
    window.addEventListener("beforeunload", function () {
      if (cameraStream) {
        cameraStream.getTracks().forEach(function (tr) { try { tr.stop(); } catch (e) {} });
      }
    });

    /* Language change re-render */
    document.addEventListener("languagechange", function () {
      paintPrefs();
      paintUserMeta();
      updatePasswordStrength();
      if (cameraOpen) {
        var errorEl = qs("#cameraError");
        if (errorEl && !errorEl.hidden) errorEl.textContent = t("settings.cameraDenied");
      }
    });
  }

  /* ---------- BOOT ---------- */
  function boot() {
    if (!loadSession()) { window.location.replace("login.html"); return; }
    loadPrefs();
    paintAvatar();
    paintUserMeta();
    paintTopbarUser();
    paintPrefs();
    updatePasswordStrength();
    updateMsgBadge();
    initClock();
    bind();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();