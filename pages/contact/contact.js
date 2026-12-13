/* ============================================================
   contact.js — Contact form validation + FAQ + demo save
   - Front-end only. Messages saved to localStorage ("zu_contact_messages").
   - No backend. Success toast uses window.App.toast if available.
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  function t(key) {
    return window.Language ? window.Language.t(key) : key;
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- Validation helpers ---------- */
  function setFieldError(fieldEl, message) {
    if (!fieldEl) return;
    fieldEl.classList.toggle("is-invalid", !!message);
    var errEl = fieldEl.querySelector(".form-error");
    if (errEl) errEl.textContent = message || "";
  }

  function validateField(input) {
    var field = input.closest(".form-field");
    if (!field) return true;
    var name = input.getAttribute("name");
    var value = (input.value || "").trim();
    var message = "";

    if (!value) {
      message = t("contact.errRequired");
    } else if (name === "email" && !EMAIL_RE.test(value)) {
      message = t("contact.errEmail");
    } else if (name === "message" && value.length < 10) {
      message = t("contact.errMessage");
    }

    setFieldError(field, message);
    return !message;
  }

  /* ---------- Init ---------- */
  function boot() {
    var form = qs("#contactForm");
    if (!form) return;

    var inputs = qsa("input, textarea", form);

    /* Live validation on blur */
    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        var field = input.closest(".form-field");
        if (field && field.classList.contains("is-invalid")) validateField(input);
      });
    });

    /* Submit */
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allValid = true;
      inputs.forEach(function (input) {
        if (!validateField(input)) allValid = false;
      });
      if (!allValid) {
        var firstInvalid = form.querySelector(".is-invalid input, .is-invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = {
        name: (qs("#contactName") || {}).value || "",
        email: (qs("#contactEmail") || {}).value || "",
        subject: (qs("#contactSubject") || {}).value || "",
        message: (qs("#contactMessage") || {}).value || "",
        date: new Date().toISOString()
      };

      /* Save demo message */
      var list = window.Storage.get("zu_contact_messages", []);
      if (!Array.isArray(list)) list = [];
      list.push(data);
      window.Storage.set("zu_contact_messages", list);

      /* Success */
      form.reset();
      inputs.forEach(function (input) {
        var field = input.closest(".form-field");
        if (field) setFieldError(field, "");
      });

      if (window.App.toast) {
        window.App.toast(t("contact.success"), "success", 3200);
      } else {
        alert(t("contact.success"));
      }
    });

    /* FAQ — only one open at a time (nice touch, still native <details>) */
    var faqItems = qsa(".faq-item");
    faqItems.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      });
    });

    var yearEl = qs("#yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();