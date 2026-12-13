/* ============================================================
   results.js — Search results page (professional)
   URL params: ?q= ?field= ?category= ?id= ?page=
   - Live search bar (refines without leaving the page)
   - Sidebar filters: category, availability, sort
   - Grid / list view toggle (persisted)
   - Pagination (9 per page)
   - Active filter chips
   - Drawer with "Study this book"
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var PAGE_SIZE = 9;
  var VIEW_KEY = "zu_results_view";

  function getLang() { return window.Language && window.Language.get ? window.Language.get() : "en"; }
  function t(key) { return window.Language ? window.Language.t(key) : key; }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------------- STATE ---------------- */
  var state = {
    q: "",
    field: "all",
    category: "",
    availability: "",
    sort: "relevance",
    page: 1,
    view: "grid"
  };

  /* ---------------- ELEMENT REFS ---------------- */
  var searchForm, searchInput, searchField;
  var categorySel, availabilitySel, sortSel;
  var clearAllBtn, countEl, chipsEl, gridEl, emptyEl, emptyDesc, emptyClear, pagerEl;
  var heroTitle, heroSub;

  function readURL() {
    var p = new URLSearchParams(window.location.search);
    state.q = p.get("q") || "";
    state.field = p.get("field") || "all";
    state.category = p.get("category") || "";
    state.availability = p.get("availability") || "";
    state.sort = p.get("sort") || "relevance";
    state.page = Math.max(1, parseInt(p.get("page") || "1", 10) || 1);
    var idParam = p.get("id") || "";
    return { id: idParam };
  }

  function writeURL() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.field && state.field !== "all") p.set("field", state.field);
    if (state.category) p.set("category", state.category);
    if (state.availability) p.set("availability", state.availability);
    if (state.sort && state.sort !== "relevance") p.set("sort", state.sort);
    if (state.page > 1) p.set("page", String(state.page));
    var s = p.toString();
    var url = window.location.pathname + (s ? "?" + s : "");
    window.history.replaceState(null, "", url);
  }

  function readView() {
    try {
      var v = localStorage.getItem(VIEW_KEY);
      if (v === "list" || v === "grid") state.view = v;
    } catch (e) {}
  }

  function saveView() {
    try { localStorage.setItem(VIEW_KEY, state.view); } catch (e) {}
  }

  /* ---------------- CATEGORIES ---------------- */
  function fillCategories() {
    if (!categorySel || !window.MockData) return;
    while (categorySel.options.length > 1) categorySel.remove(1);
    (window.MockData.categories || []).forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c.slug;
      opt.textContent = c.label || c.slug;
      categorySel.appendChild(opt);
    });
    categorySel.value = state.category;
  }

  function catLabel(slug) {
    if (!slug) return "—";
    if (window.MockData && window.MockData.getCategory) {
      var c = window.MockData.getCategory(slug);
      if (c) return c.label || c.slug;
    }
    return slug;
  }

  /* ---------------- FILTER + SORT ---------------- */
  function filterBooks() {
    var list = ((window.MockData && window.MockData.books) || []).slice();
    var q = (state.q || "").trim().toLowerCase();
    var field = state.field || "all";

    if (state.category) list = list.filter(function (b) { return b.category === state.category; });

    if (state.availability === "available") {
      list = list.filter(function (b) { return b.isAvailable !== false; });
    } else if (state.availability === "loan") {
      list = list.filter(function (b) { return b.isAvailable === false; });
    }

    if (q) {
      list = list.filter(function (b) {
        var hay = "";
        if (field === "title" || field === "all") hay += " " + (b.displayTitle || "");
        if (field === "author" || field === "all") hay += " " + (b.primaryAuthor || "");
        if (field === "isbn" || field === "all") hay += " " + (b.isbn || "");
        if (field === "publisher" || field === "all") hay += " " + ((b.areas && b.areas.area4 && b.areas.area4.publisher) || "");
        if (field === "year" || field === "all") hay += " " + (b.year || "");
        if (field === "subject" || field === "all") hay += " " + (((b.areas && b.areas.area6 && b.areas.area6.subjects) || []).join(" "));
        if (field === "keywords" || field === "all") hay += " " + (((b.areas && b.areas.area7 && b.areas.area7.keywords) || []).join(" "));
        if (field === "all") hay += " " + ((b.areas && b.areas.area7 && b.areas.area7.summary) || "");
        return hay.toLowerCase().indexOf(q) !== -1;
      });
    }

    switch (state.sort) {
      case "title": list.sort(function (a, b) { return (a.displayTitle || "").localeCompare(b.displayTitle || ""); }); break;
      case "author": list.sort(function (a, b) { return (a.primaryAuthor || "").localeCompare(b.primaryAuthor || ""); }); break;
      case "year": list.sort(function (a, b) { return (Number(b.year) || 0) - (Number(a.year) || 0); }); break;
    }

    return list;
  }

  /* ---------------- RENDER ---------------- */
  function render() {
    var list = filterBooks();
    var total = list.length;
    var pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > pages) state.page = pages;

    /* Hero text */
    if (heroTitle) {
      if (state.q) heroTitle.textContent = "\u201c" + state.q + "\u201d";
      else if (state.category) heroTitle.textContent = catLabel(state.category);
      else heroTitle.textContent = t("results.title");
    }
    if (heroSub) {
      if (total === 0) heroSub.textContent = t("results.none");
      else heroSub.textContent = total + " " + (total === 1 ? t("results.oneBook") : t("results.manyBooks"));
    }

    /* Count */
    if (countEl) countEl.textContent = total + " " + (total === 1 ? t("results.oneBook") : t("results.manyBooks"));

    /* Active filter chips */
    renderChips();

    /* Grid */
    if (!total) {
      gridEl.innerHTML = "";
      emptyEl.hidden = false;
      pagerEl.hidden = true;
      if (emptyDesc) {
        emptyDesc.textContent = state.q
          ? t("results.emptyDesc") + " (" + state.q + ")"
          : t("results.emptyDesc");
      }
      writeURL();
      return;
    }
    emptyEl.hidden = true;

    var start = (state.page - 1) * PAGE_SIZE;
    var pageItems = list.slice(start, start + PAGE_SIZE);

    gridEl.classList.toggle("is-list", state.view === "list");
    gridEl.innerHTML = pageItems.map(cardHtml).join("");

    qsa(".rs-card", gridEl).forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-id");
        openDrawer(id);
      });
    });

    renderPager(pages);
    writeURL();
  }

  function cardHtml(b) {
    var cat = window.MockData.getCategory(b.category);
    var catLabel = cat ? (cat.label || cat.slug) : (b.category || "");
    var isAvail = b.isAvailable !== false;
    var badge = isAvail ? "badge--success" : "badge--warning";
    var status = isAvail ? t("books.available") : t("books.onLoan");
    var coverHtml = b.cover
      ? '<img src="' + b.cover + '" alt="">'
      : "";
    return '<button class="rs-card" data-id="' + escapeHtml(b.id) + '" type="button">' +
      '<div class="rs-card__cover">' +
        coverHtml +
        '<div class="rs-card__cover-top"><span>' + escapeHtml(b.id) + '</span><span>' + escapeHtml(b.year || "") + '</span></div>' +
        '<div>' +
          '<div class="rs-card__cover-title">' + escapeHtml(b.displayTitle || "") + '</div>' +
          '<div class="rs-card__cover-author">' + escapeHtml(b.primaryAuthor || "") + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="rs-card__body">' +
        '<span class="rs-card__cat">' + escapeHtml(catLabel) + '</span>' +
        '<span class="rs-card__title">' + escapeHtml(b.displayTitle || "") + '</span>' +
        '<span class="rs-card__author">' + escapeHtml(b.primaryAuthor || "") + '</span>' +
        '<div class="rs-card__foot">' +
          '<span class="rs-card__year">' + escapeHtml(b.year || "—") + '</span>' +
          '<span class="badge ' + badge + '">' + status + '</span>' +
        '</div>' +
      '</div>' +
    '</button>';
  }

  function renderChips() {
    if (!chipsEl) return;
    var chips = [];
    if (state.category) chips.push({ key: "category", label: catLabel(state.category) });
    if (state.availability) chips.push({
      key: "availability",
      label: state.availability === "available" ? t("books.available") : t("books.onLoan")
    });
    if (state.sort && state.sort !== "relevance") {
      var sortLabels = {
        title: t("books.sortTitle"),
        author: t("books.sortAuthor"),
        year: t("books.sortYear")
      };
      chips.push({ key: "sort", label: sortLabels[state.sort] || state.sort });
    }

    if (!chips.length) { chipsEl.innerHTML = ""; return; }

    chipsEl.innerHTML = chips.map(function (c) {
      return '<span class="rs-chip" data-chip="' + c.key + '">' +
        escapeHtml(c.label) +
        '<span class="rs-chip__x" data-chip-x="' + c.key + '" aria-label="Remove">&times;</span>' +
      '</span>';
    }).join("");

    qsa("[data-chip-x]", chipsEl).forEach(function (x) {
      x.addEventListener("click", function (e) {
        e.stopPropagation();
        var key = x.getAttribute("data-chip-x");
        if (key === "category") state.category = "";
        if (key === "availability") state.availability = "";
        if (key === "sort") state.sort = "relevance";
        syncSelects();
        state.page = 1;
        render();
      });
    });
  }

  function syncSelects() {
    if (categorySel) categorySel.value = state.category;
    if (availabilitySel) availabilitySel.value = state.availability;
    if (sortSel) sortSel.value = state.sort;
    if (searchInput) searchInput.value = state.q;
    if (searchField) searchField.value = state.field;
  }

  function renderPager(pages) {
    if (!pagerEl) return;
    if (pages <= 1) { pagerEl.hidden = true; return; }
    pagerEl.hidden = false;

    var items = [];
    items.push('<button class="rs-page rs-page--nav" data-page="' + (state.page - 1) + '"' + (state.page === 1 ? " disabled" : "") + '>&larr;</button>');

    var start = Math.max(1, state.page - 2);
    var end = Math.min(pages, state.page + 2);
    if (start > 1) {
      items.push('<button class="rs-page" data-page="1">1</button>');
      if (start > 2) items.push('<span class="rs-page" aria-hidden="true" style="border:none;background:transparent;">…</span>');
    }
    for (var i = start; i <= end; i++) {
      items.push('<button class="rs-page' + (i === state.page ? " is-active" : "") + '" data-page="' + i + '">' + i + '</button>');
    }
    if (end < pages) {
      if (end < pages - 1) items.push('<span class="rs-page" aria-hidden="true" style="border:none;background:transparent;">…</span>');
      items.push('<button class="rs-page" data-page="' + pages + '">' + pages + '</button>');
    }
    items.push('<button class="rs-page rs-page--nav" data-page="' + (state.page + 1) + '"' + (state.page === pages ? " disabled" : "") + '>&rarr;</button>');

    pagerEl.innerHTML = items.join("");

    qsa(".rs-page[data-page]", pagerEl).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = parseInt(btn.getAttribute("data-page"), 10);
        if (!p || p < 1) return;
        state.page = p;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  /* ---------------- DRAWER ---------------- */
  var drawer, drawerEls = {};

  function openDrawer(id) {
    var book = ((window.MockData && window.MockData.books) || []).filter(function (b) { return b.id === id; })[0];
    if (!book || !drawer) return;

    var coverEl = drawerEls.cover;
    if (coverEl) {
      coverEl.innerHTML = book.cover
        ? '<img src="' + book.cover + '" alt="">'
        : '<div class="bk-cover-ph">' +
            '<div class="bk-cover-ph__top"><span>' + escapeHtml(book.id) + '</span><span>' + escapeHtml(book.year || "") + '</span></div>' +
            '<div><div class="bk-cover-ph__title">' + escapeHtml(book.displayTitle || "") + '</div>' +
            '<div class="bk-cover-ph__author">' + escapeHtml(book.primaryAuthor || "") + '</div></div>' +
          '</div>';
    }

    if (drawerEls.category) drawerEls.category.textContent = catLabel(book.category);
    if (drawerEls.title) drawerEls.title.textContent = book.displayTitle || "";
    if (drawerEls.author) drawerEls.author.textContent = book.primaryAuthor || "";
    if (drawerEls.summary) drawerEls.summary.textContent = (book.areas && book.areas.area7 && book.areas.area7.summary) || t("books.noSummary");

    if (drawerEls.publisher) drawerEls.publisher.textContent = (book.areas && book.areas.area4 && book.areas.area4.publisher) || "—";
    if (drawerEls.year) drawerEls.year.textContent = book.year || "—";
    if (drawerEls.isbn) drawerEls.isbn.textContent = book.isbn || "—";

    if (drawerEls.status) {
      var isAvail = book.isAvailable !== false;
      drawerEls.status.textContent = isAvail ? t("books.available") : t("books.onLoan");
      drawerEls.status.className = "badge " + (isAvail ? "badge--success" : "badge--warning");
    }

    if (drawerEls.tags) {
      var tags = ((book.areas && book.areas.area6 && book.areas.area6.subjects) || [])
        .concat((book.areas && book.areas.area7 && book.areas.area7.keywords) || []);
      drawerEls.tags.innerHTML = tags.map(function (tg) {
        return '<span class="bk-tag">' + escapeHtml(tg) + '</span>';
      }).join("");
    }

    if (drawerEls.study) {
      drawerEls.study.href = "../study/study.html?book=" + encodeURIComponent(book.id);
    }

    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var closer = drawer.querySelector(".bk-drawer__close");
    if (closer) closer.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------------- INIT ---------------- */
  function boot() {
    searchForm = qs("#rsSearch");
    searchInput = qs("#rsSearchInput");
    searchField = qs("#rsSearchField");
    categorySel = qs("#rsCategory");
    availabilitySel = qs("#rsAvailability");
    sortSel = qs("#rsSort");
    clearAllBtn = qs("#rsClearAll");
    countEl = qs("#rsCount");
    chipsEl = qs("#rsActiveFilters");
    gridEl = qs("#rsGrid");
    emptyEl = qs("#rsEmpty");
    emptyDesc = qs("#rsEmptyDesc");
    emptyClear = qs("#rsEmptyClear");
    pagerEl = qs("#rsPagination");
    heroTitle = qs("#rsHeroTitle");
    heroSub = qs("#rsHeroSub");
    drawer = qs("#bkDrawer");

    drawerEls = {
      cover: qs("#bkCover"),
      category: qs("#bkCategory"),
      title: qs("#bkTitle"),
      author: qs("#bkAuthor"),
      summary: qs("#bkSummary"),
      publisher: qs("#bkPublisher"),
      year: qs("#bkYear"),
      isbn: qs("#bkIsbn"),
      status: qs("#bkStatus"),
      tags: qs("#bkTags"),
      study: qs("#bkStudy")
    };

    readView();
    qsa(".rs-view__btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-view") === state.view);
    });

    var urlId = readURL().id;
    fillCategories();
    syncSelects();

    /* Apply filters + render */
    render();

    /* Deep link: ?id=… opens drawer */
    if (urlId) {
      setTimeout(function () { openDrawer(urlId); }, 250);
    }

    /* Search form */
    if (searchForm) searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      state.q = (searchInput.value || "").trim();
      state.field = searchField.value || "all";
      state.page = 1;
      render();
    });

    /* Live refine while typing (debounced) */
    var typeTimer;
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        clearTimeout(typeTimer);
        typeTimer = setTimeout(function () {
          state.q = (searchInput.value || "").trim();
          state.page = 1;
          render();
        }, 250);
      });
    }

    /* Sidebar filters */
    if (categorySel) categorySel.addEventListener("change", function () {
      state.category = categorySel.value;
      state.page = 1;
      render();
    });
    if (availabilitySel) availabilitySel.addEventListener("change", function () {
      state.availability = availabilitySel.value;
      state.page = 1;
      render();
    });
    if (sortSel) sortSel.addEventListener("change", function () {
      state.sort = sortSel.value;
      state.page = 1;
      render();
    });

    /* Clear buttons */
    function clearAll() {
      state.category = "";
      state.availability = "";
      state.sort = "relevance";
      state.q = "";
      state.field = "all";
      state.page = 1;
      if (searchInput) searchInput.value = "";
      if (searchField) searchField.value = "all";
      syncSelects();
      render();
    }
    if (clearAllBtn) clearAllBtn.addEventListener("click", clearAll);
    if (emptyClear) emptyClear.addEventListener("click", clearAll);

    /* View toggle */
    qsa(".rs-view__btn").forEach(function (b) {
      b.addEventListener("click", function () {
        state.view = b.getAttribute("data-view");
        qsa(".rs-view__btn").forEach(function (x) {
          x.classList.toggle("is-active", x === b);
        });
        saveView();
        render();
      });
    });

    /* Drawer close */
    qsa("[data-drawer-close]", drawer || document).forEach(function (el) {
      el.addEventListener("click", closeDrawer);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer && !drawer.hidden) closeDrawer();
    });

    /* Language change: re-render */
    document.addEventListener("languagechange", function () {
      fillCategories();
      render();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();