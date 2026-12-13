/* ============================================================
   menu.js — hamburger panel + year stamp
   Shared on public pages (index, study, about, contact, results).

   NOTE: The theme toggle is now handled entirely by js/language.js.
   This file used to also bind [data-theme-toggle], which caused
   the toggle to fire twice on public pages. That has been removed.
   ============================================================ */
(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    /* ---------- HAMBURGER ---------- */
    var toggle = document.querySelector("[data-menu-btn]");
    var panel = document.querySelector("#mobileMenu");
    var backdrop = document.querySelector("#menuBackdrop");
    var open = false;

    function openMenu() {
      if (!panel || open) return;
      open = true;
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      if (toggle) toggle.setAttribute("aria-expanded", "true");
      if (backdrop) {
        backdrop.hidden = false;
        requestAnimationFrame(function () { backdrop.classList.add("is-visible"); });
      }
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", onEsc);
    }
    function closeMenu() {
      if (!panel || !open) return;
      open = false;
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      if (backdrop) {
        backdrop.classList.remove("is-visible");
        setTimeout(function () { backdrop.hidden = true; }, 220);
      }
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onEsc);
      if (toggle) toggle.focus();
    }
    function onEsc(e) { if (e.key === "Escape") closeMenu(); }

    if (toggle && panel) {
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        open ? closeMenu() : openMenu();
      });
      var closer = panel.querySelector("[data-menu-close]");
      if (closer) closer.addEventListener("click", closeMenu);
      if (backdrop) backdrop.addEventListener("click", closeMenu);
      panel.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setTimeout(closeMenu, 150); });
      });
    }

    /* ---------- YEAR STAMP ---------- */
    var yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();