/* index.js — Home page logic */
(function () {
  "use strict";
  var qs = window.App.qs;
  var qsa = window.App.qsa;

  /* Search */
  function initSearch() {
    var form = qs("#searchBlock");
    var fieldSel = qs("#searchField");
    var catSel = qs("#searchCategory");
    var input = qs("#searchInput");
    var clearBtn = qs("#searchClear");
    if (!form || !input) return;

    if (catSel && window.MockData) {
      window.MockData.categories.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c.slug;
        opt.textContent = c.label || c.slug;
        catSel.appendChild(opt);
      });
    }

    function refreshClear() { if (clearBtn) clearBtn.hidden = !input.value.length; }
    input.addEventListener("input", refreshClear);
    if (clearBtn) clearBtn.addEventListener("click", function () {
      input.value = ""; refreshClear(); input.focus();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      var field = fieldSel ? fieldSel.value : "all";
      var cat = catSel ? catSel.value : "";
      var params = new URLSearchParams();
      if (q) params.set("q", q);
      if (field && field !== "all") params.set("field", field);
      if (cat) params.set("category", cat);
      var s = params.toString();
      window.location.href = "pages/search/results.html" + (s ? "?" + s : "");
    });
  }

  /* Hero category chips */
  function initHeroChips() {
    var wrap = qs("#heroChips");
    if (!wrap || !window.MockData) return;
    var cats = window.MockData.categories.slice(0, 8);
    wrap.innerHTML = cats.map(function (c, i) {
      var label = escapeHtml(c.label || c.slug);
      return '<button type="button" class="hero__chip" style="--i:' + i + '" ' +
        'data-cat="' + escapeAttr(c.slug) + '">' + label + '</button>';
    }).join("");
    qsa("[data-cat]", wrap).forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.location.href = "pages/search/results.html?category=" +
          encodeURIComponent(btn.getAttribute("data-cat"));
      });
    });
  }

  /* Categories */
  var ICONS = {
    "chart-line": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
    "globe": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    "book-open": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5h8a4 4 0 0 1 4 4v10a3 3 0 0 0-3-3H2zM22 5h-8a4 4 0 0 0-4 4v10a3 3 0 0 1 3-3h9z"/></svg>',
    "graduation-cap": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 10 12 4 2 10l10 6 10-6zM6 12v5c0 1 2 3 6 3s6-2 6-3v-5"/></svg>',
    "cpu": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    "briefcase": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    "leaf": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 4s-4-1-8 1-6 6-6 10 2 5 4 5 6-2 8-6 2-10 2-10z"/><path d="M4 20c4-4 8-8 14-14"/></svg>',
    "library": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="4" height="16"/><rect x="10" y="4" width="4" height="16"/><path d="m17 5 4 15"/></svg>'
  };

  function renderCategories() {
    var grid = qs("#categoryGrid");
    if (!grid || !window.MockData) return;
    var cats = window.MockData.categories.slice(0, 8);
    var counts = window.MockData.categoryCounts || {};
    grid.innerHTML = cats.map(function (c) {
      var count = counts[c.slug] || 0;
      var href = "pages/search/results.html?category=" + encodeURIComponent(c.slug);
      return '<a class="category-card" href="' + href + '">' +
        '<div class="category-card__icon">' + (ICONS[c.icon] || ICONS.library) + '</div>' +
        '<div class="category-card__name">' + escapeHtml(c.label || c.slug) + '</div>' +
        '<div class="category-card__count">' + count + ' books</div>' +
      '</a>';
    }).join("");
  }

  /* Stats */
  function renderStats() {
    if (!window.MockData) return;
    var books = window.MockData.books;
    var cats = window.MockData.categories;
    var activeLoans = books.reduce(function (s, b) { return s + (b.totalCopies - b.availableCopies); }, 0);
    setText("#statBooks", books.length);
    setText("#statCategories", cats.length);
    setText("#statLoans", activeLoans);
  }
  function setText(sel, v) { var el = qs(sel); if (el) el.textContent = v; }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function boot() {
    initSearch();
    initHeroChips();
    renderCategories();
    renderStats();

    /* Re-render dynamic content when language changes */
    document.addEventListener("languagechange", function () {
      if (!window.MockData) return;

      /* Re-populate category dropdown */
      var catSel = document.querySelector("#searchCategory");
      if (catSel) {
        var current = catSel.value;
        while (catSel.options.length > 1) catSel.remove(1);
        window.MockData.categories.forEach(function (c) {
          var opt = document.createElement("option");
          opt.value = c.slug;
          opt.textContent = c.label || c.slug;
          catSel.appendChild(opt);
        });
        catSel.value = current || "";
      }

      /* Re-render hero chips + categories grid */
      initHeroChips();
      renderCategories();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();