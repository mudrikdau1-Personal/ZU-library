/* ============================================================
   signout.js — dedicated sign-out page
   - Guard: no session -> straight to login.html
   - Confirm: clear zu_admin_session -> login.html with flash
   - Sign out everywhere (?everywhere=1): also clears prefs
   - Cancel: back to dashboard
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;

  var SESSION_KEY = "zu_admin_session";
  var PREFS_KEY   = "zu_admin_prefs";
  var FLASH_KEY   = "zu_login_flash";

  function t(key) { return window.Language ? window.Language.t(key) : key; }

  function boot() {
    /* Guard */
    var session = window.Storage.get(SESSION_KEY, null);
    if (!session || !session.email) {
      window.location.replace("login.html");
      return;
    }

    /* Paint user info */
    var avatarEl = qs("#soAvatar");
    var nameEl = qs("#soName");
    var emailEl = qs("#soEmail");

    if (emailEl) emailEl.textContent = session.email;
    if (nameEl) nameEl.textContent = session.name || "Library Admin";
    if (avatarEl) {
      if (session.avatar) {
        avatarEl.innerHTML = "";
        var img = document.createElement("img");
        img.src = session.avatar;
        img.alt = "";
        avatarEl.appendChild(img);
      } else {
        avatarEl.textContent =
          (session.name || session.email || "A").charAt(0).toUpperCase();
      }
    }

    /* Buttons */
    var cancelBtn = qs("#soCancelBtn");
    var confirmBtn = qs("#soConfirmBtn");
    var allBtn = qs("#soSignoutAll");

    var busy = false;

    function flash(msg) {
      try { sessionStorage.setItem(FLASH_KEY, msg); } catch (e) {}
    }

    function signOut(all) {
      if (busy) return;
      busy = true;

      if (confirmBtn) {
        confirmBtn.classList.add("is-loading");
        confirmBtn.disabled = true;
      }
      if (allBtn) allBtn.disabled = true;
      if (cancelBtn) cancelBtn.disabled = true;

      window.Storage.remove(SESSION_KEY);
      if (all) window.Storage.remove(PREFS_KEY);

      flash(all ? t("signout.flashAll") : t("signout.flash"));

      setTimeout(function () {
        window.location.href = "login.html";
      }, 650);
    }

    if (confirmBtn) confirmBtn.addEventListener("click", function () { signOut(false); });
    if (allBtn) allBtn.addEventListener("click", function () { signOut(true); });
    if (cancelBtn) cancelBtn.addEventListener("click", function () {
      window.location.href = "dashboard.html";
    });

    /* Escape -> cancel */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !busy) {
        window.location.href = "dashboard.html";
      }
    });

    /* If the page was loaded with ?everywhere=1, warn the user */
    var params = new URLSearchParams(window.location.search);
    if (params.get("everywhere") === "1" && allBtn) {
      /* Visual hint only — a subtle pulse on the "everywhere" link */
      allBtn.style.color = "var(--green-700)";
      allBtn.style.fontWeight = "600";
    }

    /* Language changes: re-render title/desc/labels and reflash text */
    document.addEventListener("languagechange", function () {
      /* Language.set already translated everything with data-i18n */
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();