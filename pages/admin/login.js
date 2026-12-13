/* ============================================================
   login.js — Admin sign in (front-end only)
   Demo credentials:
     admin@zu.ac.tz / admin123
   On success: save zu_admin_session -> redirect to dashboard.html
   If session exists on load: redirect straight to dashboard.
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;

  var DEMO_EMAIL = "admin@zu.ac.tz";
  var DEMO_PASSWORD = "admin123";
  var SESSION_KEY = "zu_admin_session";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function t(key) {
    return window.Language ? window.Language.t(key) : key;
  }

  function boot() {
    /* Flash toast after a sign-out */
    try {
      var flash = sessionStorage.getItem("zu_login_flash");
      if (flash) {
        sessionStorage.removeItem("zu_login_flash");
        if (window.App && window.App.toast) {
          window.App.toast(flash, "success", 2600);
        }
      }
    } catch (e) {}

    /* Already signed in? Go straight to dashboard. */
    var existing = window.Storage.get(SESSION_KEY, null);
    if (existing && existing.email) {
      window.location.replace("dashboard.html");
      return;
    }

    var form = qs("#loginForm");
    if (!form) return;

    var emailInput = qs("#adminEmail");
    var passwordInput = qs("#adminPassword");
    var emailError = qs("#emailError");
    var passwordError = qs("#passwordError");
    var loginError = qs("#loginError");
    var loginErrorText = qs("#loginErrorText");
    var card = qs("#loginCard");
    var pwToggle = qs("#passwordToggle");

    /* ---- Password show/hide ---- */
    if (pwToggle && passwordInput) {
      pwToggle.addEventListener("click", function () {
        var isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        pwToggle.setAttribute("aria-label",
          isPassword ? t("admin.hidePassword") : t("admin.showPassword"));
        var eye = pwToggle.querySelector(".pw-eye");
        var eyeOff = pwToggle.querySelector(".pw-eye-off");
        if (eye) eye.hidden = isPassword;
        if (eyeOff) eyeOff.hidden = !isPassword;
      });
    }

    /* ---- Validation ---- */
    function clearFieldError(field, errEl) {
      if (field) field.classList.remove("is-invalid");
      if (errEl) errEl.textContent = "";
    }

    function setFieldError(field, errEl, message) {
      if (field) field.classList.add("is-invalid");
      if (errEl) errEl.textContent = message;
    }

    function validateEmail() {
      var field = emailInput ? emailInput.closest(".form-field") : null;
      var v = (emailInput && emailInput.value || "").trim();
      if (!v) {
        setFieldError(field, emailError, t("admin.errEmailRequired"));
        return false;
      }
      if (!EMAIL_RE.test(v)) {
        setFieldError(field, emailError, t("admin.errEmailInvalid"));
        return false;
      }
      clearFieldError(field, emailError);
      return true;
    }

    function validatePassword() {
      var field = passwordInput ? passwordInput.closest(".form-field") : null;
      var v = (passwordInput && passwordInput.value) || "";
      if (!v) {
        setFieldError(field, passwordError, t("admin.errPasswordRequired"));
        return false;
      }
      if (v.length < 4) {
        setFieldError(field, passwordError, t("admin.errPasswordShort"));
        return false;
      }
      clearFieldError(field, passwordError);
      return true;
    }

    if (emailInput) emailInput.addEventListener("blur", validateEmail);
    if (passwordInput) passwordInput.addEventListener("blur", validatePassword);

    if (emailInput) emailInput.addEventListener("input", function () {
      if (emailInput.closest(".form-field").classList.contains("is-invalid")) validateEmail();
      hideLoginError();
    });
    if (passwordInput) passwordInput.addEventListener("input", function () {
      if (passwordInput.closest(".form-field").classList.contains("is-invalid")) validatePassword();
      hideLoginError();
    });

    /* ---- Error banner ---- */
    function showLoginError(message) {
      if (!loginError) return;
      if (loginErrorText && message) loginErrorText.textContent = message;
      loginError.hidden = false;
      if (card) {
        card.classList.remove("is-shaking");
        void card.offsetWidth;
        card.classList.add("is-shaking");
      }
    }
    function hideLoginError() {
      if (loginError) loginError.hidden = true;
    }

    /* ---- Submit ---- */
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      hideLoginError();

      var okEmail = validateEmail();
      var okPass = validatePassword();
      if (!okEmail) { if (emailInput) emailInput.focus(); return; }
      if (!okPass)  { if (passwordInput) passwordInput.focus(); return; }

      var email = (emailInput.value || "").trim().toLowerCase();
      var password = passwordInput.value || "";

      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        window.Storage.set(SESSION_KEY, {
          email: email,
          name: "Library Admin",
          role: "admin",
          signedInAt: new Date().toISOString()
        });
        if (window.App.toast) window.App.toast(t("admin.success"), "success", 1600);
        setTimeout(function () {
          window.location.href = "dashboard.html";
        }, 500);
      } else {
        showLoginError(t("admin.invalidCredentials"));
      }
    });

    /* Re-run error text when language changes */
    document.addEventListener("languagechange", function () {
      if (loginError && !loginError.hidden && loginErrorText) {
        loginErrorText.textContent = t("admin.invalidCredentials");
      }
      if (emailInput && emailInput.closest(".form-field").classList.contains("is-invalid")) validateEmail();
      if (passwordInput && passwordInput.closest(".form-field").classList.contains("is-invalid")) validatePassword();
    });

    /* Prefill demo creds on double-click of the hint */
    var hint = document.querySelector(".login-hint");
    if (hint && emailInput && passwordInput) {
      hint.addEventListener("dblclick", function () {
        emailInput.value = DEMO_EMAIL;
        passwordInput.value = DEMO_PASSWORD;
        hideLoginError();
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();