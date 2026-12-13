/* ============================================================
   messages.js — Admin inbox (with "Read in email")
   Reads/writes: zu_contact_messages
   Each message: { name, email, subject, message, date, read }
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var SESSION_KEY = "zu_admin_session";
  var MSG_KEY = "zu_contact_messages";

  function t(key) { return window.Language ? window.Language.t(key) : key; }
  function getLang() { return window.Language && window.Language.get ? window.Language.get() : "en"; }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- STATE ---------- */
  var state = {
    messages: [],
    filtered: [],
    search: "",
    filter: "all",
    sort: "newest",
    viewingIndex: -1,
    deletingIndex: -1
  };

  /* ---------- STORAGE ---------- */
  function loadMessages() {
    var raw = window.Storage.get(MSG_KEY, []);
    if (!Array.isArray(raw)) raw = [];

    state.messages = raw.map(function (m, i) {
      return {
        name: m.name || "",
        email: m.email || "",
        subject: m.subject || "",
        message: m.message || "",
        date: m.date || new Date().toISOString(),
        read: m.read === true,
        _uid: (m.date || "") + "_" + i
      };
    });

    if (!state.messages.length) seedDemo();
  }

  function saveMessages() {
    var out = state.messages.map(function (m) {
      return {
        name: m.name,
        email: m.email,
        subject: m.subject,
        message: m.message,
        date: m.date,
        read: m.read
      };
    });
    window.Storage.set(MSG_KEY, out);
  }

  function seedDemo() {
    var now = Date.now();
    var demo = [
      {
        name: "Amina Said",
        email: "amina.said@example.com",
        subject: "Borrowing a book on marine biology",
        message: "Hello,\n\nI would like to borrow the book 'Marine Life of the Indian Ocean'. Is it currently available at the front desk?\n\nThank you,\nAmina",
        date: new Date(now - 1000 * 60 * 40).toISOString(),
        read: false
      },
      {
        name: "Juma Bakari",
        email: "juma.bakari@example.com",
        subject: "AI Study Assistant — question",
        message: "Habari,\n\nI used the AI Study Assistant to summarise a chapter and it worked well. Can I upload a PDF directly in the future?\n\nAsante,\nJuma",
        date: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
        read: false
      },
      {
        name: "Dr. Fatma Ali",
        email: "fatma.ali@zu.ac.tz",
        subject: "Adding three new titles to the catalogue",
        message: "Dear library team,\n\nPlease add the three new titles I submitted last week to the catalogue. Let me know if you need the ISBNs again.\n\nBest regards,\nDr. Fatma",
        date: new Date(now - 1000 * 60 * 60 * 30).toISOString(),
        read: true
      }
    ];
    state.messages = demo.map(function (m, i) {
      return Object.assign({ _uid: m.date + "_" + i }, m);
    });
    saveMessages();
  }

  /* ---------- HELPERS ---------- */
  function initials(name) {
    var parts = String(name || "?").trim().split(/\s+/);
    return (parts[0] ? parts[0].charAt(0) : "?") +
           (parts[1] ? parts[1].charAt(0) : "");
  }

  function formatRelative(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    var diff = Date.now() - d.getTime();
    var min = Math.floor(diff / 60000);
    if (min < 1) return t("messages.justNow");
    if (min < 60) return min + " " + t("messages.minutesAgo");
    var hr = Math.floor(min / 60);
    if (hr < 24) return hr + " " + t("messages.hoursAgo");
    var days = Math.floor(hr / 24);
    if (days < 7) return days + " " + t("messages.daysAgo");
    try {
      return d.toLocaleDateString(getLang() === "sw" ? "sw-TZ" : "en-GB", {
        day: "2-digit", month: "short", year: "numeric"
      });
    } catch (e) { return d.toDateString(); }
  }

  function formatFullDate(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    try {
      return d.toLocaleString(getLang() === "sw" ? "sw-TZ" : "en-GB", {
        day: "2-digit", month: "long", year: "numeric",
        hour: "2-digit", minute: "2-digit"
      });
    } catch (e) { return d.toLocaleString(); }
  }

  function snippet(text, n) {
    var s = String(text || "").replace(/\s+/g, " ").trim();
    return s.length > n ? s.slice(0, n - 1) + "…" : s;
  }

  /* ---------- EMAIL URL BUILDERS ---------- */
  function quoteBody(m) {
    var original = String(m.message || "").split("\n").map(function (line) {
      return "> " + line;
    }).join("\n");
    var header =
      "--- " + t("messages.originalMessage") + " ---\n" +
      t("messages.from") + ": " + (m.name || "?") + " <" + (m.email || "?") + ">\n" +
      t("messages.date") + ": " + formatFullDate(m.date) + "\n";
    return header + "\n" + original + "\n\n";
  }

  function buildEmailUrls(m) {
    var to = m.email || "";
    var subject = "Re: " + (m.subject || "");
    var body = quoteBody(m);

    var gmail =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(to) +
      "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    var mailto =
      "mailto:" + encodeURIComponent(to) +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    return { gmail: gmail, mailto: mailto };
  }

  /* ---------- ACTIONS: open in email ---------- */
  function openInGmail(m) {
    if (!m || !m.email) {
      if (window.App.toast) window.App.toast(t("messages.noEmail"), "warning", 2000);
      return;
    }
    var url = buildEmailUrls(m).gmail;
    window.open(url, "_blank", "noopener,noreferrer");
    if (window.App.toast) window.App.toast(t("messages.openingGmail"), "success", 1600);
  }

  function openInMailApp(m) {
    if (!m || !m.email) {
      if (window.App.toast) window.App.toast(t("messages.noEmail"), "warning", 2000);
      return;
    }
    window.location.href = buildEmailUrls(m).mailto;
    if (window.App.toast) window.App.toast(t("messages.openingMailApp"), "success", 1600);
  }

  function copyEmail(m) {
    if (!m || !m.email) {
      if (window.App.toast) window.App.toast(t("messages.noEmail"), "warning", 2000);
      return;
    }
    function done() {
      if (window.App.toast) window.App.toast(t("messages.copied"), "success", 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(m.email).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = m.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { if (window.App.toast) window.App.toast(m.email, "info", 3200); }
      document.body.removeChild(ta);
    }
  }

  /* ---------- FILTER + SORT ---------- */
  function applyFilters() {
    var q = state.search.trim().toLowerCase();
    var list = state.messages.slice();

    if (state.filter === "unread") list = list.filter(function (m) { return !m.read; });
    else if (state.filter === "read") list = list.filter(function (m) { return m.read; });

    if (q) {
      list = list.filter(function (m) {
        return (
          (m.name || "") + " " +
          (m.email || "") + " " +
          (m.subject || "") + " " +
          (m.message || "")
        ).toLowerCase().indexOf(q) !== -1;
      });
    }

    if (state.sort === "oldest") {
      list.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    } else if (state.sort === "name") {
      list.sort(function (a, b) { return (a.name || "").localeCompare(b.name || ""); });
    } else {
      list.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    }
    state.filtered = list;
  }

  /* ---------- RENDER ---------- */
  function renderStats() {
    var total = state.messages.length;
    var unread = state.messages.filter(function (m) { return !m.read; }).length;
    var read = total - unread;

    var today = new Date();
    var todayStr = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    var todayCount = state.messages.filter(function (m) {
      var d = new Date(m.date);
      return (d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()) === todayStr;
    }).length;

    setText("#msStatTotal", total);
    setText("#msStatUnread", unread);
    setText("#msStatRead", read);
    setText("#msStatToday", todayCount);

    var badge = document.getElementById("msgBadge");
    if (badge) {
      if (unread > 0) { badge.hidden = false; badge.textContent = unread; }
      else { badge.hidden = true; }
    }
  }
  function setText(sel, v) {
    var el = qs(sel);
    if (el) el.textContent = Number(v).toLocaleString("en-US");
  }

  function renderList() {
    var list = qs("#msList");
    var empty = qs("#msEmpty");
    var count = qs("#msCount");
    if (!list) return;

    applyFilters();

    if (count) count.textContent = state.filtered.length + " / " + state.messages.length;

    if (!state.filtered.length) {
      list.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    list.innerHTML = state.filtered.map(function (m, i) {
      var cls = m.read ? "is-read" : "is-unread";
      return '<div class="ms-row ' + cls + '" data-uid="' + escapeHtml(m._uid) + '" style="animation-delay:' + (i * 20) + 'ms" role="listitem">' +
        '<span class="ms-row__dot" aria-hidden="true"></span>' +
        '<div class="ms-row__avatar" aria-hidden="true">' + escapeHtml(initials(m.name)) + '</div>' +
        '<div class="ms-row__body">' +
          '<div class="ms-row__top">' +
            '<span class="ms-row__name">' + escapeHtml(m.name || t("messages.unknownSender")) + '</span>' +
            '<span class="ms-row__date">' + escapeHtml(formatRelative(m.date)) + '</span>' +
          '</div>' +
          '<div class="ms-row__subject">' + escapeHtml(m.subject || t("messages.noSubject")) + '</div>' +
          '<div class="ms-row__snippet">' + escapeHtml(snippet(m.message, 90)) + '</div>' +
        '</div>' +
        '<div class="ms-row__actions">' +
          '<button class="ms-row__icon-btn ms-row__icon-btn--email" type="button" data-action="email" aria-label="' + t("messages.readInEmail") + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>' +
          '</button>' +
          '<button class="ms-row__icon-btn" type="button" data-action="toggle" aria-label="' + t("messages.toggleRead") + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 12 5 5L21 5"/></svg>' +
          '</button>' +
          '<button class="ms-row__icon-btn ms-row__icon-btn--danger" type="button" data-action="delete" aria-label="' + t("common.delete") + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';
    }).join("");

    qsa(".ms-row", list).forEach(function (row) {
      var uid = row.getAttribute("data-uid");
      row.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-action]");
        if (btn) {
          e.stopPropagation();
          var action = btn.getAttribute("data-action");
          if (action === "email") {
            var i = findIndex(uid);
            if (i !== -1) openInGmail(state.messages[i]);
          } else if (action === "delete") {
            openConfirm(uid);
          } else if (action === "toggle") {
            toggleRead(uid);
          }
          return;
        }
        openDrawer(uid);
      });
    });
  }

  /* ---------- ACTIONS ---------- */
  function findIndex(uid) {
    for (var i = 0; i < state.messages.length; i++) {
      if (state.messages[i]._uid === uid) return i;
    }
    return -1;
  }

  function toggleRead(uid) {
    var i = findIndex(uid);
    if (i === -1) return;
    state.messages[i].read = !state.messages[i].read;
    saveMessages();
    renderStats();
    renderList();
    if (state.viewingIndex === i) updateDrawerReadButton();
  }

  function markAllRead() {
    var changed = 0;
    state.messages.forEach(function (m) {
      if (!m.read) { m.read = true; changed++; }
    });
    if (!changed) {
      if (window.App.toast) window.App.toast(t("messages.allAlreadyRead"), "info", 1600);
      return;
    }
    saveMessages();
    renderStats();
    renderList();
    if (window.App.toast) window.App.toast(t("messages.allMarkedRead"), "success", 1600);
  }

  /* ---------- DRAWER ---------- */
  function openDrawer(uid) {
    var i = findIndex(uid);
    if (i === -1) return;
    state.viewingIndex = i;
    var m = state.messages[i];

    if (!m.read) {
      m.read = true;
      saveMessages();
      renderStats();
      renderList();
    }

    qs("#msDrawerSubject").textContent = m.subject || t("messages.noSubject");
    qs("#msDrawerName").textContent = m.name || t("messages.unknownSender");
    var emailEl = qs("#msDrawerEmail");
    emailEl.textContent = m.email || "—";
    emailEl.href = "mailto:" + (m.email || "");
    qs("#msDrawerAvatar").textContent = initials(m.name);
    qs("#msDrawerDate").textContent = formatFullDate(m.date);
    qs("#msDrawerBody").textContent = m.message || "";

    updateDrawerReadButton();
    closeReplyMenu();

    var drawer = qs("#msDrawer");
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateDrawerReadButton() {
    var btn = qs("#msDrawerToggleRead");
    if (!btn) return;
    var i = state.viewingIndex;
    if (i === -1 || !state.messages[i]) return;
    btn.textContent = state.messages[i].read
      ? t("messages.markUnread")
      : t("messages.markRead");
  }

  function closeDrawer() {
    var drawer = qs("#msDrawer");
    if (!drawer) return;
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.viewingIndex = -1;
    closeReplyMenu();
  }

  function drawerToggleRead() {
    var i = state.viewingIndex;
    if (i === -1) return;
    state.messages[i].read = !state.messages[i].read;
    saveMessages();
    renderStats();
    renderList();
    updateDrawerReadButton();
    if (window.App.toast) {
      window.App.toast(
        state.messages[i].read ? t("messages.markedRead") : t("messages.markedUnread"),
        "success", 1400
      );
    }
  }

  /* ---------- REPLY MENU ---------- */
  function openReplyMenu() {
    var menu = qs("#msReplyMenu");
    if (menu) menu.hidden = false;
  }
  function closeReplyMenu() {
    var menu = qs("#msReplyMenu");
    if (menu) menu.hidden = true;
  }

  /* ---------- CONFIRM ---------- */
  function openConfirm(uid) {
    var i = findIndex(uid);
    if (i === -1) return;
    state.deletingIndex = i;
    var m = state.messages[i];
    var desc = qs("#msConfirmDesc");
    if (desc) desc.textContent = '"' + (m.subject || t("messages.noSubject")) + '" — ' + t("messages.confirmDesc");

    var confirm = qs("#msConfirm");
    confirm.hidden = false;
    confirm.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeConfirm() {
    var confirm = qs("#msConfirm");
    if (!confirm) return;
    confirm.hidden = true;
    confirm.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.deletingIndex = -1;
  }

  function doDelete() {
    var i = state.deletingIndex;
    if (i === -1) return;
    var wasOpen = state.viewingIndex === i;
    state.messages.splice(i, 1);
    saveMessages();
    renderStats();
    renderList();
    closeConfirm();
    if (wasOpen) closeDrawer();
    if (window.App.toast) window.App.toast(t("messages.deleted"), "success", 1600);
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

  /* ---------- BIND ---------- */
  function bind() {
    var searchEl = qs("#msSearch");
    if (searchEl) searchEl.addEventListener("input", function () {
      state.search = searchEl.value;
      renderList();
    });

    var filterEl = qs("#msFilter");
    if (filterEl) filterEl.addEventListener("change", function () {
      state.filter = filterEl.value;
      renderList();
    });

    var sortEl = qs("#msSort");
    if (sortEl) sortEl.addEventListener("change", function () {
      state.sort = sortEl.value;
      renderList();
    });

    var markAll = qs("#markAllBtn");
    if (markAll) markAll.addEventListener("click", markAllRead);

    qsa("[data-drawer-close]").forEach(function (el) {
      el.addEventListener("click", closeDrawer);
    });

    var toggleBtn = qs("#msDrawerToggleRead");
    if (toggleBtn) toggleBtn.addEventListener("click", drawerToggleRead);

    var drawerDelete = qs("#msDrawerDelete");
    if (drawerDelete) drawerDelete.addEventListener("click", function () {
      var i = state.viewingIndex;
      if (i === -1) return;
      var uid = state.messages[i]._uid;
      closeDrawer();
      setTimeout(function () { openConfirm(uid); }, 160);
    });

    /* Read in email — split button + menu */
    var emailMain = qs("#msDrawerReadInEmail");
    if (emailMain) emailMain.addEventListener("click", function () {
      var i = state.viewingIndex;
      if (i === -1) return;
      openInGmail(state.messages[i]);
    });

    var emailCaret = qs("#msReplyMenu");
    /* Toggle menu on caret — we rely on the caret svg click bubbling to main button,
       so instead the menu opens on hover/tap of the whole ms-reply block */
    var replyWrap = qs("#msReply");
    if (replyWrap) {
      /* Right-click or long-tap not needed — open menu when clicking the caret via the
         small chevron's parent area. Simpler: open menu when hovering the main button */
      var chevronBtn = document.createElement("button");
      chevronBtn.type = "button";
      chevronBtn.className = "ms-reply__caret";
      chevronBtn.setAttribute("aria-label", t("messages.moreOptions"));
      chevronBtn.innerHTML =
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
        '<path d="M6 9l6 6 6-6"/></svg>';
      chevronBtn.style.cssText =
        "position:absolute;top:0;right:0;bottom:0;width:28px;background:rgba(0,0,0,.18);" +
        "border-radius:0 var(--radius-md) var(--radius-md) 0;color:#fff;display:inline-flex;" +
        "align-items:center;justify-content:center;cursor:pointer;";
      replyWrap.appendChild(chevronBtn);
      chevronBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var menu = qs("#msReplyMenu");
        if (menu) menu.hidden ? openReplyMenu() : closeReplyMenu();
      });

      /* Give the main button right padding so the caret doesn't overlap its label */
      emailMain.style.paddingRight = "36px";
    }

    /* Menu items */
    if (emailCaret) {
      qsa("[data-reply]", emailCaret).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = state.viewingIndex;
          if (i === -1) return;
          var m = state.messages[i];
          var kind = btn.getAttribute("data-reply");
          closeReplyMenu();
          if (kind === "gmail") openInGmail(m);
          else if (kind === "mailto") openInMailApp(m);
          else if (kind === "copy") copyEmail(m);
        });
      });
    }

    /* Close menu when clicking outside */
    document.addEventListener("click", function (e) {
      if (!e.target.closest("#msReply")) closeReplyMenu();
    });

    qsa("[data-confirm-cancel]").forEach(function (el) {
      el.addEventListener("click", closeConfirm);
    });
    var confirmYes = qs("#msConfirmYes");
    if (confirmYes) confirmYes.addEventListener("click", doDelete);

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var menu = qs("#msReplyMenu");
      if (menu && !menu.hidden) { closeReplyMenu(); return; }
      var confirm = qs("#msConfirm");
      if (confirm && !confirm.hidden) { closeConfirm(); return; }
      var drawer = qs("#msDrawer");
      if (drawer && !drawer.hidden) closeDrawer();
    });
  }

  /* ---------- BOOT ---------- */
  function boot() {
    var session = window.Storage.get(SESSION_KEY, null);
    if (!session || !session.email) {
      window.location.replace("login.html");
      return;
    }

    var emailEl = qs("#dashUserEmail");
    var avatarEl = qs("#dashUserAvatar");
    if (emailEl) emailEl.textContent = session.email;
    if (avatarEl) avatarEl.textContent = (session.email || "A").charAt(0).toUpperCase();

    loadMessages();
    renderStats();
    renderList();
    bind();
    initClock();

    var logoutBtn = qs("#logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", function () {
      window.Storage.remove(SESSION_KEY);
      window.location.href = "login.html";
    });

    document.addEventListener("languagechange", function () {
      renderStats();
      renderList();
      updateDrawerReadButton();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();