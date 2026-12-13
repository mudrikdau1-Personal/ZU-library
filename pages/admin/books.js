/* ============================================================
   books.js — Book management (front-end CRUD, localStorage)
   Storage key: zu_books (array of book objects)
   Book shape:
   {
     id, title, author, category, publisher, year, isbn,
     pages, edition, editor, language,
     totalCopies, availableCopies,
     summary, keywords: [], subjects: [],
     cover: dataURL or null,
     createdAt
   }
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var SESSION_KEY = "zu_admin_session";
  var BOOKS_KEY = "zu_books";

  function t(key) { return window.Language ? window.Language.t(key) : key; }
  function getLang() { return window.Language && window.Language.get ? window.Language.get() : "en"; }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- DATA ---------- */
  var state = {
    books: [],
    filtered: [],
    search: "",
    category: "",
    availability: "",
    sort: "recent",
    editingId: null,
    deletingId: null,
    viewingId: null
  };

  function loadBooks() {
    var stored = window.Storage.get(BOOKS_KEY, null);
    if (Array.isArray(stored) && stored.length) {
      state.books = stored;
      return;
    }
    /* Seed from MockData */
    var mock = (window.MockData && window.MockData.books) || [];
    state.books = mock.map(function (b) {
      return {
        id: b.id,
        title: b.displayTitle || "",
        author: b.primaryAuthor || "",
        category: b.category || "",
        publisher: (b.areas && b.areas.area4 && b.areas.area4.publisher) || "",
        year: b.year || "",
        isbn: b.isbn || "",
        pages: (b.areas && b.areas.area5 && b.areas.area5.pages) || "",
        edition: (b.areas && b.areas.area4 && b.areas.area4.edition) || "",
        editor: (b.areas && b.areas.area4 && b.areas.area4.editor) || "",
        language: (b.areas && b.areas.area4 && b.areas.area4.language) || "English",
        totalCopies: b.totalCopies || 1,
        availableCopies: b.availableCopies || 0,
        summary: (b.areas && b.areas.area7 && b.areas.area7.summary) || "",
        keywords: (b.areas && b.areas.area7 && b.areas.area7.keywords) || [],
        subjects: (b.areas && b.areas.area6 && b.areas.area6.subjects) || [],
        cover: null,
        createdAt: Date.now()
      };
    });
    saveBooks();
  }

  function saveBooks() {
    window.Storage.set(BOOKS_KEY, state.books);
  }

  function nextId() {
    var n = 1;
    state.books.forEach(function (b) {
      var m = String(b.id).match(/(\d+)$/);
      if (m) n = Math.max(n, parseInt(m[1], 10) + 1);
    });
    return "BK-" + String(n).padStart(3, "0");
  }

  /* ---------- CATEGORY LABEL ---------- */
  function catLabel(slug) {
    if (!slug) return "—";
    if (window.MockData && window.MockData.getCategory) {
      var c = window.MockData.getCategory(slug);
      if (c) return c.label || c.slug;
    }
    return slug;
  }

  /* ---------- FILTER + SORT ---------- */
  function applyFilters() {
    var q = state.search.trim().toLowerCase();
    var list = state.books.slice();

    if (state.category) list = list.filter(function (b) { return b.category === state.category; });

    if (state.availability === "available") {
      list = list.filter(function (b) { return Number(b.availableCopies) > 0; });
    } else if (state.availability === "loan") {
      list = list.filter(function (b) { return Number(b.availableCopies) === 0; });
    }

    if (q) {
      list = list.filter(function (b) {
        var hay = [
          b.title, b.author, b.isbn, b.publisher,
          b.edition, b.editor, b.summary,
          (b.keywords || []).join(" "),
          (b.subjects || []).join(" ")
        ].join(" ").toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }

    switch (state.sort) {
      case "title":
        list.sort(function (a, b) { return (a.title || "").localeCompare(b.title || ""); });
        break;
      case "author":
        list.sort(function (a, b) { return (a.author || "").localeCompare(b.author || ""); });
        break;
      case "year":
        list.sort(function (a, b) { return (Number(b.year) || 0) - (Number(a.year) || 0); });
        break;
      default:
        list.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    }
    state.filtered = list;
  }

  /* ---------- RENDER TABLE ---------- */
  function renderTable() {
    var body = qs("#bmTableBody");
    var empty = qs("#bmEmpty");
    var count = qs("#bmCount");
    if (!body) return;

    applyFilters();
    var list = state.filtered;

    if (count) count.textContent = list.length + " / " + state.books.length;

    if (!list.length) {
      body.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    body.innerHTML = list.map(function (b, i) {
      var avail = Number(b.availableCopies) > 0;
      var badge = avail ? "badge--success" : "badge--warning";
      var badgeLabel = avail ? t("books.available") : t("books.onLoan");

      var cover = b.cover
        ? '<img src="' + b.cover + '" alt="">'
        : escapeHtml((b.title || "?").slice(0, 22));

      return '<div class="bm-row" data-id="' + escapeHtml(b.id) + '" style="animation-delay:' + (i * 20) + 'ms">' +
        '<div class="bm-row__book">' +
          '<div class="bm-row__cover">' + cover + '</div>' +
          '<div class="bm-row__text">' +
            '<div class="bm-row__title">' + escapeHtml(b.title) + '</div>' +
            '<div class="bm-row__author">' + escapeHtml(b.author || "—") + '</div>' +
            '<div class="bm-row__id">' + escapeHtml(b.id) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="bm-row__category">' + escapeHtml(catLabel(b.category)) + '</div>' +
        '<div class="bm-row__cell bm-row__cell--muted">' + escapeHtml(b.year || "—") + '</div>' +
        '<div class="bm-row__cell">' + escapeHtml(b.publisher || "—") + '</div>' +
        '<div class="bm-row__cell"><span class="badge ' + badge + '">' + badgeLabel + '</span></div>' +
        '<div class="bm-row__actions">' +
          '<button class="bm-row__icon-btn" type="button" data-action="edit" aria-label="' + t("common.edit") + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/></svg>' +
          '</button>' +
          '<button class="bm-row__icon-btn bm-row__icon-btn--danger" type="button" data-action="delete" aria-label="' + t("common.delete") + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';
    }).join("");

    qsa(".bm-row", body).forEach(function (row) {
      var id = row.getAttribute("data-id");
      row.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-action]");
        if (btn) {
          e.stopPropagation();
          if (btn.getAttribute("data-action") === "edit") openModal(id);
          else openConfirm(id);
          return;
        }
        openDrawer(id);
      });
    });
  }

  /* ---------- STATS ---------- */
  function renderStats() {
    var totalTitles = state.books.length;
    var totalCopies = state.books.reduce(function (s, b) { return s + (Number(b.totalCopies) || 0); }, 0);
    var availCopies = state.books.reduce(function (s, b) { return s + (Number(b.availableCopies) || 0); }, 0);
    var onLoan = totalCopies - availCopies;

    setText("#bmStatTitles", totalTitles);
    setText("#bmStatCopies", totalCopies);
    setText("#bmStatAvailable", availCopies);
    setText("#bmStatLoans", onLoan);
  }
  function setText(sel, v) {
    var el = qs(sel);
    if (el) el.textContent = Number(v).toLocaleString("en-US");
  }

  /* ---------- CATEGORY DROPDOWNS ---------- */
  function fillCategoryOptions() {
    var cats = (window.MockData && window.MockData.categories) || [];
    var filterSel = qs("#bmCategory");
    var formSel = qs("#bmCategoryField");

    if (filterSel) {
      var v = filterSel.value;
      while (filterSel.options.length > 1) filterSel.remove(1);
      cats.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c.slug;
        opt.textContent = c.label || c.slug;
        filterSel.appendChild(opt);
      });
      filterSel.value = v || "";
    }
    if (formSel) {
      formSel.innerHTML = "";
      cats.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c.slug;
        opt.textContent = c.label || c.slug;
        formSel.appendChild(opt);
      });
    }
  }

  /* ---------- MODAL ---------- */
  var coverData = null;

  function openModal(id) {
    state.editingId = id || null;
    var modal = qs("#bmModal");
    if (!modal) return;

    var book = id ? state.books.filter(function (b) { return b.id === id; })[0] : null;
    var isEdit = !!book;

    qs("#bmId").value = book ? book.id : "";
    qs("#bmTitle").value = book ? book.title : "";
    qs("#bmAuthor").value = book ? book.author : "";
    qs("#bmCategoryField").value = book ? (book.category || "") : ((window.MockData.categories[0] || {}).slug || "");
    qs("#bmPublisher").value = book ? book.publisher : "";
    qs("#bmYear").value = book ? book.year : "";
    qs("#bmIsbn").value = book ? book.isbn : "";
    qs("#bmPages").value = book ? book.pages : "";
    qs("#bmEdition").value = book ? book.edition : "";
    qs("#bmEditor").value = book ? book.editor : "";
    qs("#bmLanguage").value = book ? book.language : "English";
    qs("#bmTotalCopies").value = book ? book.totalCopies : 1;
    qs("#bmAvailableCopies").value = book ? book.availableCopies : 1;
    qs("#bmSummary").value = book ? book.summary : "";
    qs("#bmKeywords").value = book ? (book.keywords || []).join(", ") : "";
    qs("#bmSubjects").value = book ? (book.subjects || []).join(", ") : "";

    coverData = book ? book.cover : null;
    updateCoverPreview();

    qs("#bmModalEyebrow").textContent = isEdit ? t("common.edit") : t("books.addBook");
    qs("#bmModalTitle").textContent = isEdit ? t("books.editBookTitle") : t("books.addBookTitle");
    qs("#bmSubmit").textContent = isEdit ? t("books.saveChanges") : t("books.saveBook");

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(function () { qs("#bmTitle").focus(); }, 80);
  }

  function closeModal() {
    var modal = qs("#bmModal");
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.editingId = null;
    coverData = null;
    qsa(".form-field.is-invalid", modal).forEach(function (f) { f.classList.remove("is-invalid"); });
  }

  /* ---------- COVER UPLOAD ---------- */
  function updateCoverPreview() {
    var img = qs("#coverPreview");
    var inner = qs("#coverDropInner");
    var remove = qs("#coverRemove");
    if (!img || !inner || !remove) return;
    if (coverData) {
      img.src = coverData;
      img.hidden = false;
      inner.hidden = true;
      remove.hidden = false;
    } else {
      img.src = "";
      img.hidden = true;
      inner.hidden = false;
      remove.hidden = true;
    }
  }

  function handleFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      if (window.App.toast) window.App.toast(t("books.onlyImages"), "warning");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      if (window.App.toast) window.App.toast(t("books.fileTooLarge"), "warning");
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      coverData = e.target.result;
      updateCoverPreview();
    };
    reader.readAsDataURL(file);
  }

  /* ---------- SAVE ---------- */
  function saveForm(e) {
    e.preventDefault();
    var id = state.editingId;
    var title = qs("#bmTitle").value.trim();
    var author = qs("#bmAuthor").value.trim();
    var category = qs("#bmCategoryField").value;
    var total = parseInt(qs("#bmTotalCopies").value, 10) || 0;
    var avail = parseInt(qs("#bmAvailableCopies").value, 10) || 0;

    var valid = true;
    function markInvalid(el) {
      valid = false;
      var f = el.closest(".form-field");
      if (f) f.classList.add("is-invalid");
    }
    qsa(".form-field.is-invalid").forEach(function (f) { f.classList.remove("is-invalid"); });

    if (!title) markInvalid(qs("#bmTitle"));
    if (!author) markInvalid(qs("#bmAuthor"));
    if (total < 1) markInvalid(qs("#bmTotalCopies"));
    if (avail > total) markInvalid(qs("#bmAvailableCopies"));

    if (!valid) {
      if (window.App.toast) window.App.toast(t("books.fixErrors"), "warning");
      return;
    }

    var payload = {
      title: title,
      author: author,
      category: category,
      publisher: qs("#bmPublisher").value.trim(),
      year: qs("#bmYear").value.trim(),
      isbn: qs("#bmIsbn").value.trim(),
      pages: qs("#bmPages").value.trim(),
      edition: qs("#bmEdition").value.trim(),
      editor: qs("#bmEditor").value.trim(),
      language: qs("#bmLanguage").value.trim() || "English",
      totalCopies: total,
      availableCopies: avail,
      summary: qs("#bmSummary").value.trim(),
      keywords: qs("#bmKeywords").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      subjects: qs("#bmSubjects").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      cover: coverData
    };

    if (id) {
      var i = state.books.findIndex(function (b) { return b.id === id; });
      if (i !== -1) state.books[i] = Object.assign({}, state.books[i], payload);
    } else {
      payload.id = nextId();
      payload.createdAt = Date.now();
      state.books.push(payload);
    }

    saveBooks();
    renderStats();
    renderTable();
    closeModal();
    if (window.App.toast) window.App.toast(t("books.saved"), "success", 1600);
  }

  /* ---------- CONFIRM DELETE ---------- */
  function openConfirm(id) {
    state.deletingId = id;
    var confirm = qs("#bmConfirm");
    var book = state.books.filter(function (b) { return b.id === id; })[0];
    qs("#bmConfirmDesc").textContent = book ? '"' + book.title + '" — ' + t("books.confirmDesc") : t("books.confirmDesc");
    confirm.hidden = false;
    confirm.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeConfirm() {
    var confirm = qs("#bmConfirm");
    if (!confirm) return;
    confirm.hidden = true;
    confirm.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.deletingId = null;
  }
  function doDelete() {
    var id = state.deletingId;
    if (!id) return;
    state.books = state.books.filter(function (b) { return b.id !== id; });
    saveBooks();
    renderStats();
    renderTable();
    closeConfirm();
    if (qs("#bmDrawer") && !qs("#bmDrawer").hidden) closeDrawer();
    if (window.App.toast) window.App.toast(t("books.deleted"), "success", 1600);
  }

  /* ---------- DRAWER ---------- */
  function openDrawer(id) {
    var book = state.books.filter(function (b) { return b.id === id; })[0];
    if (!book) return;
    state.viewingId = id;

    var cover = qs("#bmDrawerCover");
    if (cover) {
      cover.innerHTML = book.cover
        ? '<img src="' + book.cover + '" alt="">'
        : '<div class="cover-ph">' +
            '<div class="cover-ph__top"><span>' + escapeHtml(book.id) + '</span><span>' + escapeHtml(book.year || "") + '</span></div>' +
            '<div><div class="cover-ph__title">' + escapeHtml(book.title) + '</div>' +
            '<div class="cover-ph__author">' + escapeHtml(book.author || "") + '</div></div>' +
          '</div>';
    }

    qs("#bmDrawerCategory").textContent = catLabel(book.category);
    qs("#bmDrawerTitle").textContent = book.title;
    qs("#bmDrawerAuthor").textContent = book.author || "—";
    qs("#bmDrawerSummary").textContent = book.summary || t("books.noSummary");
    qs("#bmDrawerPublisher").textContent = book.publisher || "—";
    qs("#bmDrawerYear").textContent = book.year || "—";
    qs("#bmDrawerIsbn").textContent = book.isbn || "—";
    qs("#bmDrawerPages").textContent = book.pages || "—";
    qs("#bmDrawerEdition").textContent = book.edition || "—";
    qs("#bmDrawerEditor").textContent = book.editor || "—";
    qs("#bmDrawerLanguage").textContent = book.language || "—";
    qs("#bmDrawerCopies").textContent = (book.availableCopies || 0) + " / " + (book.totalCopies || 0);

    var statusEl = qs("#bmDrawerStatus");
    var isAvail = Number(book.availableCopies) > 0;
    statusEl.textContent = isAvail ? t("books.available") : t("books.onLoan");
    statusEl.className = "badge " + (isAvail ? "badge--success" : "badge--warning");

    var tags = qs("#bmDrawerTags");
    var allTags = (book.keywords || []).concat(book.subjects || []);
    tags.innerHTML = allTags.length
      ? allTags.map(function (tag, i) {
          var soft = (book.subjects || []).indexOf(tag) !== -1 && (book.keywords || []).indexOf(tag) === -1;
          return '<span class="bm-tag' + (soft ? " bm-tag--soft" : "") + '">' + escapeHtml(tag) + '</span>';
        }).join("")
      : "";

    var drawer = qs("#bmDrawer");
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    var drawer = qs("#bmDrawer");
    if (!drawer) return;
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.viewingId = null;
  }

  /* ---------- BIND ---------- */
  function bind() {
    /* Filters */
    var searchEl = qs("#bmSearch");
    if (searchEl) searchEl.addEventListener("input", function () {
      state.search = searchEl.value;
      renderTable();
    });
    var catEl = qs("#bmCategory");
    if (catEl) catEl.addEventListener("change", function () {
      state.category = catEl.value;
      renderTable();
    });
    var availEl = qs("#bmAvailability");
    if (availEl) availEl.addEventListener("change", function () {
      state.availability = availEl.value;
      renderTable();
    });
    var sortEl = qs("#bmSort");
    if (sortEl) sortEl.addEventListener("change", function () {
      state.sort = sortEl.value;
      renderTable();
    });

    /* Add buttons */
    var addBtn = qs("#addBookBtn");
    if (addBtn) addBtn.addEventListener("click", function () { openModal(); });
    var emptyAdd = qs("#emptyAddBtn");
    if (emptyAdd) emptyAdd.addEventListener("click", function () { openModal(); });

    /* Modal close */
    qsa("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    /* Form submit */
    var form = qs("#bmForm");
    if (form) form.addEventListener("submit", saveForm);

    /* Cover upload */
    var coverInput = qs("#coverInput");
    if (coverInput) coverInput.addEventListener("change", function () {
      if (coverInput.files && coverInput.files[0]) handleFile(coverInput.files[0]);
    });
    var drop = qs("#coverDrop");
    if (drop) {
      ["dragenter", "dragover"].forEach(function (ev) {
        drop.addEventListener(ev, function (e) {
          e.preventDefault();
          drop.style.borderColor = "var(--green-500)";
          drop.style.background = "var(--green-50)";
        });
      });
      ["dragleave", "drop"].forEach(function (ev) {
        drop.addEventListener(ev, function (e) {
          e.preventDefault();
          drop.style.borderColor = "";
          drop.style.background = "";
        });
      });
      drop.addEventListener("drop", function (e) {
        if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      });
    }
    var coverRemove = qs("#coverRemove");
    if (coverRemove) coverRemove.addEventListener("click", function (e) {
      e.preventDefault();
      coverData = null;
      if (coverInput) coverInput.value = "";
      updateCoverPreview();
    });

    /* Drawer close */
    qsa("[data-drawer-close]").forEach(function (el) {
      el.addEventListener("click", closeDrawer);
    });

    /* Confirm close + delete */
    qsa("[data-confirm-cancel]").forEach(function (el) {
      el.addEventListener("click", closeConfirm);
    });
    var confirmYes = qs("#bmConfirmYes");
    if (confirmYes) confirmYes.addEventListener("click", doDelete);

    /* Drawer edit / delete */
    var drawerEdit = qs("#bmDrawerEdit");
    if (drawerEdit) drawerEdit.addEventListener("click", function () {
      var id = state.viewingId;
      closeDrawer();
      setTimeout(function () { openModal(id); }, 180);
    });
    var drawerDelete = qs("#bmDrawerDelete");
    if (drawerDelete) drawerDelete.addEventListener("click", function () {
      var id = state.viewingId;
      closeDrawer();
      setTimeout(function () { openConfirm(id); }, 180);
    });

    /* Escape closes topmost */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var confirm = qs("#bmConfirm");
      if (confirm && !confirm.hidden) { closeConfirm(); return; }
      var drawer = qs("#bmDrawer");
      if (drawer && !drawer.hidden) { closeDrawer(); return; }
      var modal = qs("#bmModal");
      if (modal && !modal.hidden) closeModal();
    });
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
      var lang = getLang();
      try {
        dateEl.textContent = d.toLocaleDateString(lang === "sw" ? "sw-TZ" : "en-GB", {
          day: "2-digit", month: "short", year: "numeric"
        });
      } catch (e) { dateEl.textContent = d.toDateString(); }
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- BOOT ---------- */
  function boot() {
    /* Guard */
    var session = window.Storage.get(SESSION_KEY, null);
    if (!session || !session.email) {
      window.location.replace("login.html");
      return;
    }

    var emailEl = qs("#dashUserEmail");
    var avatarEl = qs("#dashUserAvatar");
    if (emailEl) emailEl.textContent = session.email;
    if (avatarEl) avatarEl.textContent = (session.email || "A").charAt(0).toUpperCase();

    loadBooks();
    fillCategoryOptions();
    renderStats();
    renderTable();
    bind();
    initClock();

    /* Sign out */
    var logoutBtn = qs("#logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", function () {
      window.Storage.remove(SESSION_KEY);
      window.location.href = "login.html";
    });

    /* Language change re-render */
    document.addEventListener("languagechange", function () {
      fillCategoryOptions();
      renderTable();
      /* Update modal labels if open */
      var modal = qs("#bmModal");
      if (modal && !modal.hidden) {
        var isEdit = !!state.editingId;
        qs("#bmModalEyebrow").textContent = isEdit ? t("common.edit") : t("books.addBook");
        qs("#bmModalTitle").textContent = isEdit ? t("books.editBookTitle") : t("books.addBookTitle");
        qs("#bmSubmit").textContent = isEdit ? t("books.saveChanges") : t("books.saveBook");
      }
      /* Update drawer labels if open */
      var drawer = qs("#bmDrawer");
      if (drawer && !drawer.hidden && state.viewingId) openDrawer(state.viewingId);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();