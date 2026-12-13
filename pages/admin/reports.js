/* ============================================================
   reports.js — Admin reports (simplified: no Top publishers)
   Reads: zu_books, zu_contact_messages
   Renders: summary, bars, donut, month bars, activity
   Export: CSV of the current snapshot
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var SESSION_KEY = "zu_admin_session";
  var BOOKS_KEY = "zu_books";
  var MSG_KEY = "zu_contact_messages";

  function t(key) { return window.Language ? window.Language.t(key) : key; }
  function getLang() { return window.Language && window.Language.get ? window.Language.get() : "en"; }
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- DATA ---------- */
  var data = { books: [], messages: [] };

  function loadData() {
    var books = window.Storage.get(BOOKS_KEY, null);
    if (!Array.isArray(books)) books = [];
    if (!books.length && window.MockData && window.MockData.books) {
      books = window.MockData.books.map(function (b) {
        return {
          title: b.displayTitle || "",
          category: b.category || "",
          publisher: (b.areas && b.areas.area4 && b.areas.area4.publisher) || "",
          year: b.year || "",
          totalCopies: b.totalCopies || 1,
          availableCopies: b.availableCopies || 0,
          createdAt: Date.now()
        };
      });
    }
    data.books = books;

    var msgs = window.Storage.get(MSG_KEY, []);
    data.messages = Array.isArray(msgs) ? msgs : [];
  }

  function catLabel(slug) {
    if (!slug) return t("reports.uncategorised");
    if (window.MockData && window.MockData.getCategory) {
      var c = window.MockData.getCategory(slug);
      if (c) return c.label || c.slug;
    }
    return slug;
  }

  /* ---------- SUMMARY ---------- */
  function renderSummary() {
    var books = data.books;
    var totalTitles = books.length;
    var totalCopies = books.reduce(function (s, b) { return s + (Number(b.totalCopies) || 0); }, 0);
    var availCopies = books.reduce(function (s, b) { return s + (Number(b.availableCopies) || 0); }, 0);
    var onLoan = totalCopies - availCopies;

    var now = new Date();
    var monthKey = now.getFullYear() + "-" + now.getMonth();
    var monthMessages = data.messages.filter(function (m) {
      if (!m.date) return false;
      var d = new Date(m.date);
      return (d.getFullYear() + "-" + d.getMonth()) === monthKey;
    }).length;

    setText("#rpSumBooks", totalTitles);
    setText("#rpSumCopies", totalCopies);
    setText("#rpSumLoans", onLoan);
    setText("#rpSumMessages", monthMessages);
  }
  function setText(sel, v) {
    var el = qs(sel);
    if (el) el.textContent = Number(v).toLocaleString("en-US");
  }

  /* ---------- BOOKS BY CATEGORY ---------- */
  function renderCategoryBars() {
    var wrap = qs("#rpCategoryBars");
    if (!wrap) return;
    var counts = {};
    data.books.forEach(function (b) {
      var k = b.category || "__none__";
      counts[k] = (counts[k] || 0) + 1;
    });
    var entries = Object.keys(counts).map(function (k) {
      return { key: k, label: catLabel(k === "__none__" ? "" : k), count: counts[k] };
    }).sort(function (a, b) { return b.count - a.count; });

    if (!entries.length) {
      wrap.innerHTML = '<p class="rp-publishers__empty">' + escapeHtml(t("reports.noBooks")) + "</p>";
      return;
    }

    var max = entries[0].count;
    wrap.innerHTML = entries.map(function (e) {
      var pct = max ? Math.round((e.count / max) * 100) : 0;
      return '<div class="rp-bar">' +
        '<span class="rp-bar__label" title="' + escapeHtml(e.label) + '">' + escapeHtml(e.label) + '</span>' +
        '<span class="rp-bar__track"><span class="rp-bar__fill" data-pct="' + pct + '"></span></span>' +
        '<span class="rp-bar__value">' + e.count + '</span>' +
      '</div>';
    }).join("");

    requestAnimationFrame(function () {
      qsa(".rp-bar__fill", wrap).forEach(function (el, i) {
        var pct = parseInt(el.getAttribute("data-pct"), 10) || 0;
        setTimeout(function () { el.style.width = pct + "%"; }, 60 * i);
      });
    });
  }

  /* ---------- DONUT ---------- */
  function renderDonut() {
    var avail = 0, loan = 0;
    data.books.forEach(function (b) {
      avail += Number(b.availableCopies) || 0;
      loan += (Number(b.totalCopies) || 0) - (Number(b.availableCopies) || 0);
    });
    var total = avail + loan;

    var availArc = qs(".rp-donut__arc--avail");
    var loanArc = qs(".rp-donut__arc--loan");
    var big = qs("#rpDonutBig");
    var legendAvail = qs("#rpLegendAvail");
    var legendLoan = qs("#rpLegendLoan");

    var R = 78;
    var C = 2 * Math.PI * R;

    if (!total) {
      if (availArc) availArc.setAttribute("stroke-dasharray", "0 " + C);
      if (loanArc) loanArc.setAttribute("stroke-dasharray", "0 " + C);
      if (big) big.textContent = "0%";
      if (legendAvail) legendAvail.textContent = "0";
      if (legendLoan) legendLoan.textContent = "0";
      return;
    }

    var availRatio = avail / total;
    var availLen = C * availRatio;
    var loanLen = C - availLen;

    if (availArc) {
      availArc.setAttribute("stroke-dasharray", availLen + " " + C);
      availArc.setAttribute("stroke-dashoffset", "0");
    }
    if (loanArc) {
      loanArc.setAttribute("stroke-dasharray", loanLen + " " + C);
      loanArc.setAttribute("stroke-dashoffset", String(-availLen));
    }
    if (big) big.textContent = Math.round(availRatio * 100) + "%";
    if (legendAvail) legendAvail.textContent = avail.toLocaleString("en-US");
    if (legendLoan) legendLoan.textContent = loan.toLocaleString("en-US");
  }

  /* ---------- MONTH BARS ---------- */
  function renderMonthBars() {
    var wrap = qs("#rpMonthBars");
    if (!wrap) return;

    var now = new Date();
    var months = [];
    for (var i = 11; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        key: d.getFullYear() + "-" + d.getMonth(),
        label: d.toLocaleDateString(getLang() === "sw" ? "sw-TZ" : "en-GB", { month: "short" }),
        count: 0
      });
    }

    data.books.forEach(function (b) {
      var ts = Number(b.createdAt);
      if (!ts) return;
      var d = new Date(ts);
      var key = d.getFullYear() + "-" + d.getMonth();
      var found = months.filter(function (m) { return m.key === key; })[0];
      if (found) found.count++;
    });

    var max = months.reduce(function (m, x) { return Math.max(m, x.count); }, 0) || 1;

    wrap.innerHTML = months.map(function (m) {
      var pct = Math.round((m.count / max) * 100);
      return '<div class="rp-month" title="' + m.label + ' ' + m.count + '">' +
        '<span class="rp-month__value">' + (m.count || "") + '</span>' +
        '<span class="rp-month__bar" data-pct="' + pct + '" style="height:' + (pct || 2) + '%"></span>' +
        '<span class="rp-month__label">' + m.label + '</span>' +
      '</div>';
    }).join("");

    requestAnimationFrame(function () {
      qsa(".rp-month__bar", wrap).forEach(function (el, i) {
        setTimeout(function () { el.classList.add("is-drawn"); }, 40 * i);
      });
    });
  }

  /* ---------- ACTIVITY ---------- */
  function renderActivity() {
    var wrap = qs("#rpActivity");
    if (!wrap) return;

    var events = [];

    data.books.forEach(function (b) {
      if (!b.createdAt) return;
      events.push({
        type: "book",
        title: b.title || "—",
        meta: b.author || "",
        date: b.createdAt
      });
    });

    data.messages.forEach(function (m) {
      events.push({
        type: "msg",
        title: m.subject || t("messages.noSubject"),
        meta: m.name || "",
        date: new Date(m.date || Date.now()).getTime()
      });
    });

    events.sort(function (a, b) { return b.date - a.date; });
    events = events.slice(0, 8);

    if (!events.length) {
      wrap.innerHTML = '<li class="rp-activity__empty">' + escapeHtml(t("reports.noActivity")) + "</li>";
      return;
    }

    wrap.innerHTML = events.map(function (ev) {
      var icon = ev.type === "book"
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 5h8a4 4 0 0 1 4 4v10a3 3 0 0 0-3-3H2zM22 5h-8a4 4 0 0 0-4 4v10a3 3 0 0 1 3-3h9z"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
      var dotClass = ev.type === "book" ? "" : " rp-activity__dot--msg";
      return '<li class="rp-activity__item">' +
        '<span class="rp-activity__dot' + dotClass + '">' + icon + '</span>' +
        '<div class="rp-activity__body">' +
          '<div class="rp-activity__title">' + escapeHtml(ev.title) + '</div>' +
          '<div class="rp-activity__meta">' + escapeHtml(ev.meta) + ' · ' + escapeHtml(formatRelative(ev.date)) + '</div>' +
        '</div>' +
      '</li>';
    }).join("");
  }

  function formatRelative(ts) {
    var diff = Date.now() - ts;
    var min = Math.floor(diff / 60000);
    if (min < 1) return t("messages.justNow");
    if (min < 60) return min + " " + t("messages.minutesAgo");
    var hr = Math.floor(min / 60);
    if (hr < 24) return hr + " " + t("messages.hoursAgo");
    var days = Math.floor(hr / 24);
    if (days < 7) return days + " " + t("messages.daysAgo");
    try {
      return new Date(ts).toLocaleDateString(getLang() === "sw" ? "sw-TZ" : "en-GB", {
        day: "2-digit", month: "short", year: "numeric"
      });
    } catch (e) { return new Date(ts).toDateString(); }
  }

  /* ---------- EXPORT CSV ---------- */
  function exportCSV() {
    var rows = [];
    rows.push(['"Report","Zanzibar University Digital Library"']);
    rows.push(['"Generated","' + new Date().toISOString() + '"']);
    rows.push([]);

    rows.push(['"SUMMARY"']);
    var totalCopies = data.books.reduce(function (s, b) { return s + (Number(b.totalCopies) || 0); }, 0);
    var availCopies = data.books.reduce(function (s, b) { return s + (Number(b.availableCopies) || 0); }, 0);
    rows.push(['"Books (titles)"', '"' + data.books.length + '"']);
    rows.push(['"Total copies"', '"' + totalCopies + '"']);
    rows.push(['"Available copies"', '"' + availCopies + '"']);
    rows.push(['"On loan"', '"' + (totalCopies - availCopies) + '"']);
    rows.push(['"Messages"', '"' + data.messages.length + '"']);
    rows.push([]);

    rows.push(['"BOOKS BY CATEGORY"']);
    var counts = {};
    data.books.forEach(function (b) {
      var k = b.category || "__none__";
      counts[k] = (counts[k] || 0) + 1;
    });
    Object.keys(counts).forEach(function (k) {
      rows.push(['"' + catLabel(k === "__none__" ? "" : k).replace(/"/g, '""') + '"', '"' + counts[k] + '"']);
    });
    rows.push([]);

    rows.push(['"ALL BOOKS"']);
    rows.push(['"Title"', '"Author"', '"Category"', '"Publisher"', '"Year"', '"Copies"', '"Available"']);
    data.books.forEach(function (b) {
      var line = [
        b.title || "",
        b.author || "",
        catLabel(b.category),
        b.publisher || "",
        b.year || "",
        b.totalCopies || "",
        b.availableCopies || ""
      ].map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; });
      rows.push(line);
    });

    var csv = rows.map(function (r) { return r.join(","); }).join("\r\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "zu-library-report-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (window.App.toast) window.App.toast(t("reports.exported"), "success", 1800);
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
    var unread = data.messages.filter(function (m) { return !m.read; }).length;
    var badge = document.getElementById("msgBadge");
    if (!badge) return;
    if (unread > 0) { badge.hidden = false; badge.textContent = unread; }
    else { badge.hidden = true; }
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

    loadData();
    renderSummary();
    renderCategoryBars();
    renderDonut();
    renderMonthBars();
    renderActivity();
    updateMsgBadge();
    initClock();

    var exportBtn = qs("#rpExportBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportCSV);

    var logoutBtn = qs("#logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", function () {
      window.Storage.remove(SESSION_KEY);
      window.location.href = "login.html";
    });

    document.addEventListener("languagechange", function () {
      renderSummary();
      renderCategoryBars();
      renderDonut();
      renderMonthBars();
      renderActivity();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();