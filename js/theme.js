/* ============================================================
   LMC — theme.js
   Applies light/dark theme, persists the choice, exposes toggles.
   ============================================================ */
(function (global) {
  "use strict";

  var STORAGE_KEY = "theme";
  var DEFAULT = "light";

  function detectInitial() {
    var saved = global.Storage.get(STORAGE_KEY, null);
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return DEFAULT;
  }

  var current = detectInitial();
  document.documentElement.setAttribute("data-theme", current);

  function updateToggles() {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", current === "dark" ? "true" : "false");
      var labelKey = current === "dark" ? "nav.lightMode" : "nav.darkMode";
      if (global.Language && global.Language.t) {
        btn.setAttribute("aria-label", global.Language.t(labelKey));
      }
    });
  }

  function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") return;
    current = theme;
    document.documentElement.setAttribute("data-theme", theme);
    global.Storage.set(STORAGE_KEY, theme);
    updateToggles();
    document.dispatchEvent(
      new CustomEvent("themechange", { detail: { theme: theme } })
    );
  }

  function toggle() {
    setTheme(current === "dark" ? "light" : "dark");
  }

  function boot() {
    updateToggles();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", toggle);
    });
    // React to OS theme changes if user has not made an explicit choice
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (e) {
        if (!global.Storage.get(STORAGE_KEY, null)) {
          setTheme(e.matches ? "dark" : "light");
        }
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  // Re-render labels when language changes
  document.addEventListener("languagechange", updateToggles);

  global.Theme = {
    get: function () { return current; },
    set: setTheme,
    toggle: toggle
  };
})(window);