/* ============================================================
   dashboard.js — Admin dashboard
   - Guard: redirect to login.html if no session
   - Sidebar collapse toggle (saved in localStorage: "zu_dash_collapsed")
   - Mobile: sidebar opens as drawer via the same toggle button
   - Live clock + date (updates every second)
   - Welcome message with admin name
   - Stat cards from MockData + saved contact messages
   - Sign out
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var SESSION_KEY = "zu_admin_session";
  var COLLAPSE_KEY = "zu_dash_collapsed";

  function t(key) {
    return window.Language ? window.Language.t(key) : key;
  }
  function getLang() {
    return window.Language && window.Language.get ? window.Language.get() : "en";
  }

  function boot() {
    /* ---------- GUARD ---------- */
    var session = window.Storage.get(SESSION_KEY, null);
    if (!session || !session.email) {
      window.location.replace("login.html");
      return;
    }

    /* ---------- USER INFO ---------- */
    var emailEl = qs("#dashUserEmail");
    var avatarEl = qs("#dashUserAvatar");
    var nameEl = qs("#dashUserName");
    var welcomeEl = qs("#dashWelcome");

    var adminName = session.name || "Admin";
    var displayName = adminName.split(" ")[0];

    if (emailEl) emailEl.textContent = session.email;
    if (avatarEl) avatarEl.textContent = (session.email || "A").charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = displayName;
    if (welcomeEl) welcomeEl.textContent = getGreeting();

    /* ---------- SIDEBAR COLLAPSE ---------- */
    var layout = qs("#dashLayout");
    var sidebar = qs("#dashSidebar");
    var toggleBtn = qs("#sidebarToggle");
    var backdrop = qs("#dashSidebarBackdrop");

    var isMobile = function () { return window.matchMedia("(max-width: 960px)").matches; };

    if (layout && !isMobile()) {
      var saved = localStorage.getItem(COLLAPSE_KEY) === "1";
      layout.classList.toggle("is-collapsed", saved);
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(!saved));
    }

    function syncToggleIcon() {
      if (!toggleBtn) return;
      var collapsed = layout && layout.classList.contains("is-collapsed");
      var collapse = toggleBtn.querySelector(".dash-toggle__collapse");
      var expand = toggleBtn.querySelector(".dash-toggle__expand");
      if (collapse) collapse.hidden = collapsed;
      if (expand) expand.hidden = !collapsed;
    }
    syncToggleIcon();

    function toggleDesktopCollapse() {
      if (!layout) return;
      var nowCollapsed = !layout.classList.contains("is-collapsed");
      layout.classList.toggle("is-collapsed", nowCollapsed);
      localStorage.setItem(COLLAPSE_KEY, nowCollapsed ? "1" : "0");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(!nowCollapsed));
      syncToggleIcon();
    }

    var drawerOpen = false;
    function openDrawer() {
      if (!sidebar || drawerOpen) return;
      drawerOpen = true;
      sidebar.classList.add("is-open");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
      if (backdrop) {
        backdrop.hidden = false;
        requestAnimationFrame(function () { backdrop.classList.add("is-visible"); });
      }
      document.body.style.overflow = "hidden";
    }
    function closeDrawer() {
      if (!sidebar || !drawerOpen) return;
      drawerOpen = false;
      sidebar.classList.remove("is-open");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
      if (backdrop) {
        backdrop.classList.remove("is-visible");
        setTimeout(function () { backdrop.hidden = true; }, 200);
      }
      document.body.style.overflow = "";
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        if (isMobile()) {
          drawerOpen ? closeDrawer() : openDrawer();
        } else {
          toggleDesktopCollapse();
        }
      });
    }
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });

    window.addEventListener("resize", function () {
      if (!isMobile()) closeDrawer();
    });

    /* ---------- LIVE CLOCK ---------- */
    var clockTimeEl = qs("#dashClockTime");
    var clockDateEl = qs("#dashClockDate");

    function pad(n) { return String(n).padStart(2, "0"); }

    function updateClock() {
      if (!clockTimeEl || !clockDateEl) return;
      var now = new Date();
      clockTimeEl.textContent =
        pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());

      var lang = getLang();
      try {
        clockDateEl.textContent = now.toLocaleDateString(lang === "sw" ? "sw-TZ" : "en-GB", {
          day: "2-digit", month: "short", year: "numeric"
        });
      } catch (e) {
        clockDateEl.textContent = now.toDateString();
      }
    }
    updateClock();
    setInterval(updateClock, 1000);

    /* ---------- GREETING ---------- */
    function getGreeting() {
      var h = new Date().getHours();
      var lang = getLang();
      if (lang === "sw") {
        if (h < 12) return "Habari za asubuhi";
        if (h < 17) return "Habari za mchana";
        return "Habari za jioni";
      }
      if (h < 12) return "Good morning";
      if (h < 17) return "Good afternoon";
      return "Good evening";
    }

    /* ---------- STATS ---------- */
    function renderStats() {
      if (!window.MockData) return;
      var books = window.MockData.books || [];
      var cats = window.MockData.categories || [];
      var activeLoans = books.reduce(function (sum, b) {
        return sum + ((b.totalCopies || 0) - (b.availableCopies || 0));
      }, 0);
      var msgs = window.Storage.get("zu_contact_messages", []);
      var msgCount = Array.isArray(msgs) ? msgs.length : 0;

      setText("#dashStatBooks", books.length);
      setText("#dashStatCategories", cats.length);
      setText("#dashStatLoans", activeLoans);
      setText("#dashStatMessages", msgCount);
    }
    function setText(sel, v) {
      var el = qs(sel);
      if (el) el.textContent = Number(v).toLocaleString("en-US");
    }

    /* ---------- DISABLE "Soon" LINKS ---------- */
    qsa('.dash-nav__item[aria-disabled="true"]').forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        if (window.App.toast) window.App.toast(t("admin.comingSoonToast"), "info", 1600);
      });
    });

    /* ---------- LOGOUT ---------- */
    var logoutBtn = qs("#logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", function () {
      window.Storage.remove(SESSION_KEY);
      if (window.App.toast) window.App.toast(t("admin.loggedOut"), "success", 1200);
      setTimeout(function () { window.location.href = "login.html"; }, 300);
    });

    /* ---------- LANGUAGE CHANGE ---------- */
    document.addEventListener("languagechange", function () {
      if (welcomeEl) welcomeEl.textContent = getGreeting();
      updateClock();
    });

    /* ---------- INIT ---------- */
    renderStats();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();