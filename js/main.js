/* ============================================================
   LMC — main.js
   Shared utilities + page bootstrap: toasts, modals,
   formatting, demo-mode notice.
   ============================================================ */
(function (global) {
  "use strict";

  /* ---------- DOM shortcuts ---------- */
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* ---------- Formatting helpers ---------- */
  function formatDate(iso, lang) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    try {
      return d.toLocaleDateString(lang === "sw" ? "sw-TZ" : "en-GB", {
        year: "numeric", month: "short", day: "numeric"
      });
    } catch (e) {
      return d.toDateString();
    }
  }

  function formatNumber(n, lang) {
    try {
      return Number(n).toLocaleString(lang === "sw" ? "sw-TZ" : "en-GB");
    } catch (e) {
      return String(n);
    }
  }

  function timeUntil(targetIso, lang) {
    var target = new Date(targetIso).getTime();
    var now = Date.now();
    var diff = target - now;
    if (diff <= 0) return "0";
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000) / 60000);
    var parts = [];
    if (days) parts.push(days + "d");
    if (hours) parts.push(hours + "h");
    if (minutes && !days) parts.push(minutes + "m");
    return parts.join(" ") || "0";
  }

  /* ---------- Toast system ---------- */
  function ensureToastStack() {
    var stack = qs(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      stack.setAttribute("role", "status");
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    return stack;
  }

  /**
   * Show a toast.
   * @param {string} message
   * @param {"success"|"danger"|"warning"|"info"|"default"} [variant]
   * @param {number} [duration=3500]
   */
  function toast(message, variant, duration) {
    var stack = ensureToastStack();
    var el = document.createElement("div");
    el.className = "toast" + (variant ? " toast--" + variant : "");
    el.textContent = message;
    stack.appendChild(el);
    var ms = typeof duration === "number" ? duration : 3500;
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, ms);
    return el;
  }

  /* ---------- Minimal modal helper ---------- */
  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    var focusable = m.querySelector("button, [href], input, select, textarea");
    if (focusable) focusable.focus();
    document.addEventListener("keydown", escClose);
    function escClose(e) {
      if (e.key === "Escape") closeModal(id);
    }
    m._escClose = escClose;
  }

  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    if (m._escClose) {
      document.removeEventListener("keydown", m._escClose);
      m._escClose = null;
    }
  }

  /* ---------- Demo-mode notice ---------- */
  function showDemoNoticeOnce() {
    var shown = global.Storage.get("demoNoticeShown", false);
    if (shown) return;
    if (global.Language) {
      toast(global.Language.t("notices.demoModeDesc"), "info", 6000);
      global.Storage.set("demoNoticeShown", true);
    }
  }

  /* ---------- Page bootstrap ---------- */
  function boot() {
    // Reveal body once CSS is applied (avoids flash in some setups)
    document.body.classList.add("is-ready");

    // Adjust all links starting with "@root/" to the correct relative path
    var rootPrefix = document.body.getAttribute("data-root-prefix") || "";
    qsa('a[href^="@root/"]').forEach(function (a) {
      a.href = a.href.replace("@root/", rootPrefix);
    });

    showDemoNoticeOnce();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  global.App = {
    qs: qs,
    qsa: qsa,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    formatDate: formatDate,
    formatNumber: formatNumber,
    timeUntil: timeUntil
  };
})(window);