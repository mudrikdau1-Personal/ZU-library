/* ============================================================
   study.js — Study with AI (professional)
   Features:
   - Search a book from the catalogue -> load as AI source
   - Upload a document (PDF, TXT, MD, CSV)
   - Paste text
   - Fullscreen chat
   - Clear chat
   - Keyboard shortcuts: "/" focus search, Esc exit fullscreen,
     Ctrl/Cmd+Enter send
   ============================================================ */
(function () {
  "use strict";

  var qs = window.App.qs;
  var qsa = window.App.qsa;

  var STORAGE_KEY = "zu_study_state";

  function getLang() { return window.Language && window.Language.get ? window.Language.get() : "en"; }
  function t(key) { return window.Language ? window.Language.t(key) : key; }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  var EXAMPLE_TEXT =
    "Chapter 3 — Photosynthesis\n\n" +
    "Photosynthesis is the process by which green plants, algae, and some bacteria " +
    "convert light energy into chemical energy stored in glucose. It takes place " +
    "mainly in the chloroplasts, using the green pigment chlorophyll to absorb " +
    "sunlight. The overall equation is:\n\n" +
    "    6CO2 + 6H2O + light → C6H12O6 + 6O2\n\n" +
    "The process has two main stages: the light-dependent reactions, which occur " +
    "in the thylakoid membranes and produce ATP and NADPH, and the Calvin cycle, " +
    "which occurs in the stroma and uses ATP and NADPH to fix carbon dioxide into " +
    "glucose. Factors affecting the rate of photosynthesis include light intensity, " +
    "carbon dioxide concentration, and temperature.";

  /* ---------------- STATE ---------------- */
  var state = {
    text: "",
    sourceLabel: "",
    ready: false,
    tab: "search",
    history: [],
    fullscreen: false,
    searchQuery: "",
    searchDebounce: null,
    currentPdf: null
  };

  /* ---------------- ELEMENT REFS ---------------- */
  var sourceMeta, currentSourceLabel, useSourceBtn;
  var sourceText, sourceCount, loadExampleBtn, clearSourceBtn;
  var bookSearchInput, bookSearchResults, bookSearchEmpty;
  var dropzone, docInput, fileChip, fileChipName, fileChipSize, fileRemoveBtn, uploadStatus;
  var chatThread, chatInput, chatSend, chatForm, chatStatus, quickWrap;
  var layout, sourcePanel, chatPanel, fullscreenBtn, clearChatBtn;
  var studyPage;

  /* ---------------- STATE PERSIST ---------------- */
  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        text: state.text,
        sourceLabel: state.sourceLabel,
        ready: state.ready,
        tab: state.tab,
        fullscreen: state.fullscreen
      }));
    } catch (e) {}
  }
  function loadState() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (typeof s.text === "string") state.text = s.text;
      if (typeof s.sourceLabel === "string") state.sourceLabel = s.sourceLabel;
      state.ready = !!s.ready;
      if (s.tab === "upload" || s.tab === "paste" || s.tab === "search") state.tab = s.tab;
      state.fullscreen = !!s.fullscreen;
    } catch (e) {}
  }

  /* ---------------- SOURCE MANAGEMENT ---------------- */
  function setSource(text, label) {
    state.text = text || "";
    state.sourceLabel = label || "";
    state.ready = false; /* not "used" until user clicks Use this text */
    updateSourceMeta();
    saveState();
    refreshUseSourceButton();
  }

  function markSourceUsed() {
    state.ready = true;
    updateSourceMeta();
    saveState();
    refreshUseSourceButton();
    setChatEnabled(true);
    setStatus(t("study.chatStatusReady"));
    addMessage("ai", t("study.ackText") + "\n\n" + t("study.ackHint"));
    if (window.App.toast) window.App.toast(t("study.textLoaded"), "success", 1800);
  }

  function clearSource() {
    state.text = "";
    state.sourceLabel = "";
    state.ready = false;
    if (sourceText) sourceText.value = "";
    if (fileChip) fileChip.hidden = true;
    if (uploadStatus) { uploadStatus.hidden = true; uploadStatus.innerHTML = ""; uploadStatus.classList.remove("is-error"); }
    updateCount();
    updateSourceMeta();
    refreshUseSourceButton();
    setChatEnabled(false);
    setStatus(t("study.chatStatusWaiting"));
    saveState();
  }

  function updateCount() {
    if (!sourceText || !sourceCount) return;
    sourceCount.textContent = sourceText.value.length + " chars";
  }

  function updateSourceMeta() {
    if (!sourceMeta) return;
    sourceMeta.textContent = state.text
      ? (state.ready ? t("study.sourceReady") : t("study.sourceUnused"))
      : t("study.sourceEmpty");
    sourceMeta.classList.toggle("is-ready", state.ready);

    if (currentSourceLabel) {
      if (state.sourceLabel) {
        currentSourceLabel.textContent = t("study.sourcePrefix") + " " + state.sourceLabel;
        currentSourceLabel.classList.add("is-active");
      } else {
        currentSourceLabel.textContent = t("study.noSourceSelected");
        currentSourceLabel.classList.remove("is-active");
      }
    }
  }

  function refreshUseSourceButton() {
    if (!useSourceBtn) return;
    useSourceBtn.disabled = !state.text || state.text.trim().length < 20;
  }

  /* ---------------- TABS ---------------- */
  function switchTab(tab) {
    state.tab = tab;
    saveState();
    qsa(".study-tab").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-tab") === tab);
      b.setAttribute("aria-selected", String(b.getAttribute("data-tab") === tab));
    });
    qsa(".study-tabpanel").forEach(function (p) {
      p.classList.toggle("is-active", p.getAttribute("data-tabpanel") === tab);
    });
    if (tab === "search" && bookSearchInput) setTimeout(function () { bookSearchInput.focus(); }, 80);
    if (tab === "paste" && sourceText) setTimeout(function () { sourceText.focus(); }, 80);
  }

  /* ---------------- BOOK SEARCH ---------------- */
  function bookSearch(query) {
    if (!window.MockData || !window.MockData.books) return [];
    var q = query.trim().toLowerCase();
    if (!q) return [];
    return window.MockData.books.filter(function (b) {
      var hay = [
        b.displayTitle || "",
        b.primaryAuthor || "",
        b.isbn || "",
        (b.areas && b.areas.area4 && b.areas.area4.publisher) || "",
        b.year || "",
        ((b.areas && b.areas.area6 && b.areas.area6.subjects) || []).join(" "),
        ((b.areas && b.areas.area7 && b.areas.area7.keywords) || []).join(" "),
        (b.areas && b.areas.area7 && b.areas.area7.summary) || ""
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 8);
  }

  function renderBookResults(query) {
    if (!bookSearchResults || !bookSearchEmpty) return;
    state.searchQuery = query;

    if (!query.trim()) {
      bookSearchResults.innerHTML = "";
      bookSearchResults.hidden = true;
      bookSearchEmpty.hidden = true;
      return;
    }

    var results = bookSearch(query);

    if (!results.length) {
      bookSearchResults.innerHTML = "";
      bookSearchResults.hidden = true;
      bookSearchEmpty.hidden = false;
      return;
    }

    bookSearchEmpty.hidden = true;
    bookSearchResults.hidden = false;
    bookSearchResults.innerHTML = results.map(function (b, i) {
      var cat = window.MockData.getCategory(b.category);
      var catLabel = cat ? (cat.label || cat.slug) : b.category;
      var isAvail = b.isAvailable !== false;
      var cover = b.cover
        ? '<img src="' + b.cover + '" alt="">'
        : escapeHtml((b.displayTitle || "?").slice(0, 18));
      return '<button class="search-result" data-book-id="' + escapeHtml(b.id) + '" style="animation-delay:' + (i * 30) + 'ms">' +
        '<span class="search-result__cover">' + cover + '</span>' +
        '<div class="search-result__body">' +
          '<div class="search-result__title">' + escapeHtml(b.displayTitle || "") + '</div>' +
          '<div class="search-result__author">' + escapeHtml(b.primaryAuthor || "") + '</div>' +
          '<div class="search-result__cat">' + escapeHtml(catLabel) + '</div>' +
        '</div>' +
        '<span class="search-result__status ' + (isAvail ? 'is-avail' : '') + '">' +
          (isAvail ? t("books.available") : t("books.onLoan")) +
        '</span>' +
      '</button>';
    }).join("");

    qsa(".search-result", bookSearchResults).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-book-id");
        selectBook(id);
      });
    });
  }

  function selectBook(bookId) {
    var book = (window.MockData.books || []).filter(function (b) { return b.id === bookId; })[0];
    if (!book) return;

    var parts = [];
    parts.push(book.displayTitle || "");
    if (book.primaryAuthor) parts.push(t("books.fieldAuthor") + ": " + book.primaryAuthor);
    if (book.isbn) parts.push("ISBN: " + book.isbn);
    var pub = book.areas && book.areas.area4 && book.areas.area4.publisher;
    if (pub) parts.push(t("books.fieldPublisher") + ": " + pub);
    if (book.year) parts.push(t("books.fieldYear") + ": " + book.year);
    var cat = window.MockData.getCategory(book.category);
    if (cat) parts.push(t("books.fieldCategory") + ": " + (cat.label || cat.slug));
    var summary = book.areas && book.areas.area7 && book.areas.area7.summary;
    var keywords = (book.areas && book.areas.area7 && book.areas.area7.keywords) || [];
    var subjects = (book.areas && book.areas.area6 && book.areas.area6.subjects) || [];

    parts.push("");
    if (summary) parts.push(summary);
    if (keywords.length) parts.push("Keywords: " + keywords.join(", "));
    if (subjects.length) parts.push("Subjects: " + subjects.join(", "));

    var text = parts.join("\n");
    setSource(text, book.displayTitle || "Book");
    if (sourceText) sourceText.value = text;
    updateCount();
    bookSearchInput.value = "";
    renderBookResults("");
    markSourceUsed();
    switchTab("paste");
  }

  /* ---------------- UPLOAD ---------------- */
  function showUploadStatus(html, isError) {
    if (!uploadStatus) return;
    uploadStatus.hidden = false;
    uploadStatus.innerHTML = html;
    uploadStatus.classList.toggle("is-error", !!isError);
  }

  function fileSizeStr(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function handleFile(file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showUploadStatus(t("study.fileTooLarge"), true);
      return;
    }
    if (fileChip && fileChipName && fileChipSize) {
      fileChipName.textContent = file.name;
      fileChipSize.textContent = fileSizeStr(file.size);
      fileChip.hidden = false;
    }

    var ext = (file.name.split(".").pop() || "").toLowerCase();

    if (ext === "pdf") {
      extractPdf(file);
      return;
    }

    /* Text-like files */
    var reader = new FileReader();
    reader.onload = function (e) {
      var text = String(e.target.result || "");
      if (!text.trim()) {
        showUploadStatus(t("study.fileEmpty"), true);
        return;
      }
      setSource(text, file.name);
      if (sourceText) sourceText.value = text;
      updateCount();
      showUploadStatus(t("study.fileLoaded") + " — " + fileSizeStr(file.size), false);
      markSourceUsed();
      switchTab("paste");
    };
    reader.onerror = function () {
      showUploadStatus(t("study.fileReadError"), true);
    };
    reader.readAsText(file);
  }

  function extractPdf(file) {
    showUploadStatus('<span class="study-spinner"></span><span>' + t("study.pdfLoading") + '</span>', false);

    if (window.pdfjsLib) {
      doPdfExtract(file);
      return;
    }
    var script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.onload = function () {
      try {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      } catch (e) {}
      doPdfExtract(file);
    };
    script.onerror = function () {
      showUploadStatus(t("study.pdfLoadError"), true);
    };
    document.head.appendChild(script);
  }

  function doPdfExtract(file) {
    try {
      var reader = new FileReader();
      reader.onload = function (e) {
        window.pdfjsLib.getDocument({ data: new Uint8Array(e.target.result) }).promise.then(function (pdf) {
          var totalPages = pdf.numPages;
          var collected = [];
          var pagePromises = [];
          for (var p = 1; p <= totalPages; p++) {
            pagePromises.push(
              pdf.getPage(p).then(function (page) {
                return page.getTextContent().then(function (content) {
                  return content.items.map(function (it) { return it.str; }).join(" ");
                });
              })
            );
          }
          Promise.all(pagePromises).then(function (pages) {
            var text = pages.join("\n\n").trim();
            if (!text) {
              showUploadStatus(t("study.pdfEmpty"), true);
              return;
            }
            setSource(text, file.name);
            if (sourceText) sourceText.value = text;
            updateCount();
            showUploadStatus(t("study.pdfLoaded") + " — " + totalPages + " " + t("study.pdfPages") + ", " + fileSizeStr(file.size), false);
            markSourceUsed();
            switchTab("paste");
          }).catch(function () {
            showUploadStatus(t("study.pdfReadError"), true);
          });
        }).catch(function () {
          showUploadStatus(t("study.pdfReadError"), true);
        });
      };
      reader.onerror = function () { showUploadStatus(t("study.fileReadError"), true); };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      showUploadStatus(t("study.pdfReadError"), true);
    }
  }

  /* ---------------- CHAT ---------------- */
  function setStatus(text) { if (chatStatus) chatStatus.textContent = text; }

  function setChatEnabled(on) {
    if (chatInput) chatInput.disabled = !on;
    if (chatSend) chatSend.disabled = !on;
    if (quickWrap) {
      quickWrap.querySelectorAll("button").forEach(function (b) { b.disabled = !on; });
    }
    if (on && chatInput) chatInput.focus();
  }

  function addMessage(role, text) {
    if (!chatThread) return;
    var msg = document.createElement("div");
    msg.className = "msg msg--" + role;
    var avatar = document.createElement("div");
    avatar.className = "msg__avatar";
    avatar.textContent = role === "ai" ? "AI" : "You";
    var bubble = document.createElement("div");
    bubble.className = "msg__bubble";
    bubble.innerHTML = renderMarkdownLite(text);
    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatThread.appendChild(msg);
    chatThread.scrollTop = chatThread.scrollHeight;
    return msg;
  }

  function addTyping() {
    if (!chatThread) return null;
    var msg = document.createElement("div");
    msg.className = "msg msg--ai";
    msg.innerHTML =
      '<div class="msg__avatar">AI</div>' +
      '<div class="msg__bubble"><span class="msg__typing"><span></span><span></span><span></span></span></div>';
    chatThread.appendChild(msg);
    chatThread.scrollTop = chatThread.scrollHeight;
    return msg;
  }

  function removeEl(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }

  function renderMarkdownLite(text) {
    var safe = escapeHtml(text);
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    var lines = safe.split("\n");
    var html = "";
    var inList = false;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (/^\s*-\s+/.test(line)) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += "<li>" + line.replace(/^\s*-\s+/, "") + "</li>";
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        html += (html && !/<ul>$/.test(html) ? "<br>" : "") + line;
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  function firstWords(text, n) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    return clean.split(" ").slice(0, n).join(" ");
  }

  function replyFor(prompt) {
    var p = (prompt || "").toLowerCase();
    var src = state.text || "";
    var lang = getLang();

    if (/summar|muhtasari/.test(p)) {
      return lang === "sw"
        ? "**Muhtasari**\n\nMaandishi yako yanahusu: *" + firstWords(src, 18) + "…*\n\nMambo makuu:\n- Dhana kuu imeelezwa\n- Michakato au hatua muhimu zimetajwa\n- Sababu au sababu zinazohusiana zimeainishwa\n\nUngependa muhtasari mfupi zaidi au wa kina zaidi?"
        : "**Summary**\n\nYour text is about: *" + firstWords(src, 18) + "…*\n\nKey points:\n- The main concept is defined\n- Important processes or steps are described\n- Contributing factors or conditions are listed\n\nWould you like a shorter or a more detailed summary?";
    }
    if (/explain|elez/.test(p)) {
      return lang === "sw"
        ? "**Maelezo**\n\nHapa ni maelezo rahisi:\n\n1. Wazo kuu: maandishi yanahusu *" + firstWords(src, 12) + "…*\n2. Kwa nini ni muhimu: linaeleza jinsi jambo linavyofanya kazi na kwa nini ni muhimu.\n3. Mfano: fikiria mchakato kama hatua — ingizo, utendaji, na matokeo.\n\nUnataka nikupe mfano wa dunia halisi?"
        : "**Explanation**\n\nHere is a simple explanation:\n\n1. Main idea: the text is about *" + firstWords(src, 12) + "…*\n2. Why it matters: it describes how something works and why it is important.\n3. Analogy: think of the process as steps — input, action, and result.\n\nWant a real-world example?";
    }
    if (/question|maswali|quiz|revision/.test(p)) {
      return lang === "sw"
        ? "**Maswali ya marudio**\n\n1. Dhana kuu ni ipi?\n2. Hatua kuu ni zipi?\n3. Ni mambo gani yanaathiri mchakato?\n4. Kwa nini ni muhimu?\n5. Toa mfano mmoja wa dunia halisi.\n\nNiambie majibu yako nikakusaidie kuangalia."
        : "**Revision questions**\n\n1. What is the main concept?\n2. What are the key steps?\n3. Which factors affect the process?\n4. Why does it matter?\n5. Give one real-world example.\n\nTell me your answers and I'll help you check them.";
    }
    if (/translat|kiswahili|swahili/.test(p)) {
      return lang === "sw"
        ? "**Tafsiri (Kiswahili)**\n\nKwa ufupi, maandishi yanasema: *" + firstWords(src, 20) + "…*\n\nIkiwa unataka tafsiri ya sentensi moja moja, nibandikie sentensi husika."
        : "**Translation to Kiswahili**\n\nIn short, the text says: *" + firstWords(src, 20) + "…*\n\nIf you want sentence-by-sentence translation, paste the sentence you'd like translated.";
    }
    if (/photosynth|chlorophyll|plant/.test(p) || /photosynth|chlorophyll/.test(src.toLowerCase())) {
      return lang === "sw"
        ? "**Kuhusu usanisinuru**\n\nUsanisinuru ni mchakato wa mimea kugeuza nishati ya mwanga kuwa nishati ya kemikali (glukosi).\n\n- Hutokea kwenye kloroplasti\n- Hutumia klorofili kunasa mwanga\n- Hatua kuu: mwitikio wenye mwanga na mzunguko wa Calvin\n\nUnataka nikujengee maswali ya mtihani?"
        : "**About photosynthesis**\n\nPhotosynthesis is how plants turn light energy into chemical energy (glucose).\n\n- Takes place in chloroplasts\n- Uses chlorophyll to capture light\n- Main stages: light-dependent reactions and the Calvin cycle\n\nWant me to build a set of exam questions?";
    }
    if (/water|h2o|maji/.test(p)) {
      return lang === "sw"
        ? "Maji ni moja ya viambato muhimu. Katika muktadha wa maandishi yako, yanahusika moja kwa moja na mchakato unaoelezwa. Unataka maelezo zaidi?"
        : "Water is one of the key inputs. In the context of your text, it is directly involved in the process described. Want more detail?";
    }
    if (/temperature|joto/.test(p)) {
      return lang === "sw"
        ? "Joto huathiri kasi ya athari za kemikali. Katika maandishi yako, joto linaonekana kama kigezo kinachoathiri mchakato. Unataka mfano?"
        : "Temperature affects the rate of chemical reactions. In your text, it appears as a factor affecting the process. Want an example?";
    }
    return lang === "sw"
      ? "Nimekusikia. Kwa mujibu wa maandishi yako kuhusu *" + firstWords(src, 14) + "…* — unaweza kuniuliza:\n\n- *Fanya muhtasari wa sura hii*\n- *Eleza kwa urahisi*\n- *Nipe maswali ya marudio*\n- *Tafsiri kwa Kiswahili*\n\nAu uliza swali lolote mahususi."
      : "Got it. Based on your text about *" + firstWords(src, 14) + "…* — you can ask me to:\n\n- *Summarise this chapter*\n- *Explain it simply*\n- *Give me revision questions*\n- *Translate to Kiswahili*\n\nOr ask any specific question.";
  }

  function sendPrompt(prompt) {
    if (!state.ready) {
      if (window.App.toast) window.App.toast(t("study.loadFirst"), "warning", 2200);
      return;
    }
    var q = (prompt || "").trim();
    if (!q) return;

    addMessage("user", q);
    state.history.push({ role: "user", text: q });
    if (chatInput) chatInput.value = "";
    var typing = addTyping();
    setStatus(t("study.chatStatusThinking"));
    setTimeout(function () {
      removeEl(typing);
      var reply = replyFor(q);
      addMessage("ai", reply);
      state.history.push({ role: "ai", text: reply });
      setStatus(t("study.chatStatusReady"));
    }, 600 + Math.random() * 500);
  }

    /* ---------------- FULLSCREEN ---------------- */
  function setFullscreen(on) {
    state.fullscreen = !!on;
    document.body.classList.toggle("study-fullscreen", state.fullscreen);
    if (layout) layout.classList.toggle("is-fullscreen", state.fullscreen);
    if (fullscreenBtn) {
      var iconExpand = fullscreenBtn.querySelector(".icon--expand");
      var iconShrink = fullscreenBtn.querySelector(".icon--shrink");
      if (iconExpand) iconExpand.hidden = state.fullscreen;
      if (iconShrink) iconShrink.hidden = !state.fullscreen;
      fullscreenBtn.setAttribute("title", state.fullscreen ? t("study.exitFullscreen") : t("study.enterFullscreen"));
    }
    document.body.style.overflow = state.fullscreen ? "hidden" : "";
    /* Scroll chat to the bottom in case messages were off-screen */
    if (chatThread) {
      setTimeout(function () { chatThread.scrollTop = chatThread.scrollHeight; }, 30);
    }
    saveState();
  }

  /* ---------------- BOOT ---------------- */
  function boot() {
    sourceMeta = qs("#sourceMeta");
    currentSourceLabel = qs("#currentSourceLabel");
    useSourceBtn = qs("#useSourceBtn");
    sourceText = qs("#sourceText");
    sourceCount = qs("#sourceCount");
    loadExampleBtn = qs("#loadExampleBtn");
    clearSourceBtn = qs("#clearSourceBtn");
    bookSearchInput = qs("#bookSearchInput");
    bookSearchResults = qs("#bookSearchResults");
    bookSearchEmpty = qs("#bookSearchEmpty");
    dropzone = qs("#dropzone");
    docInput = qs("#docInput");
    fileChip = qs("#fileChip");
    fileChipName = qs("#fileChipName");
    fileChipSize = qs("#fileChipSize");
    fileRemoveBtn = qs("#fileRemoveBtn");
    uploadStatus = qs("#uploadStatus");
    chatThread = qs("#chatThread");
    chatInput = qs("#chatInput");
    chatSend = qs("#chatSend");
    chatForm = qs("#chatForm");
    chatStatus = qs("#chatStatus");
    quickWrap = qs("#quickActions");
    layout = qs("#studyLayout");
    sourcePanel = qs("#studySource");
    chatPanel = qs("#studyChat");
    fullscreenBtn = qs("#fullscreenBtn");
    clearChatBtn = qs("#clearChatBtn");
        studyPage = document.querySelector(".study-page");

    /* Ensure the page loader is out of the way (never bleeds through fullscreen) */
    var loader = qs("#pageLoader");
    if (loader) {
      setTimeout(function () {
        loader.classList.add("is-hidden");
        loader.hidden = true;
      }, 600);
    }

    loadState();

    /* Welcome */
    if (chatThread) {
      addMessage("ai", t("study.welcome"));
    }

    /* Restore state */
    if (sourceText && state.text) sourceText.value = state.text;
    updateCount();
    updateSourceMeta();
    refreshUseSourceButton();
    setChatEnabled(state.ready);
    setStatus(state.ready ? t("study.chatStatusReady") : t("study.chatStatusWaiting"));
    switchTab(state.tab);
    if (state.fullscreen) setFullscreen(true);

    /* Tabs */
    qsa(".study-tab").forEach(function (b) {
      b.addEventListener("click", function () { switchTab(b.getAttribute("data-tab")); });
    });

    /* Paste text */
    if (sourceText) sourceText.addEventListener("input", function () {
      if (state.ready) { state.ready = false; setChatEnabled(false); setStatus(t("study.chatStatusWaiting")); }
      setSource(sourceText.value, "");
      updateCount();
      updateSourceMeta();
      refreshUseSourceButton();
    });
    if (loadExampleBtn) loadExampleBtn.addEventListener("click", function () {
      if (!sourceText) return;
      sourceText.value = EXAMPLE_TEXT;
      setSource(EXAMPLE_TEXT, "Photosynthesis");
      updateCount();
      switchTab("paste");
      sourceText.focus();
    });
    if (clearSourceBtn) clearSourceBtn.addEventListener("click", clearSource);
    if (useSourceBtn) useSourceBtn.addEventListener("click", function () {
      if (state.text && state.text.trim().length >= 20) markSourceUsed();
    });

    /* Search */
    if (bookSearchInput) {
      bookSearchInput.addEventListener("input", function () {
        clearTimeout(state.searchDebounce);
        state.searchDebounce = setTimeout(function () {
          renderBookResults(bookSearchInput.value);
        }, 160);
      });
    }

    /* Upload */
    if (docInput) docInput.addEventListener("change", function () {
      if (docInput.files && docInput.files[0]) handleFile(docInput.files[0]);
    });
    if (dropzone) {
      ["dragenter", "dragover"].forEach(function (ev) {
        dropzone.addEventListener(ev, function (e) {
          e.preventDefault();
          dropzone.classList.add("is-dragover");
        });
      });
      ["dragleave", "drop"].forEach(function (ev) {
        dropzone.addEventListener(ev, function (e) {
          e.preventDefault();
          dropzone.classList.remove("is-dragover");
        });
      });
      dropzone.addEventListener("drop", function (e) {
        if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      });
    }
    if (fileRemoveBtn) fileRemoveBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (docInput) docInput.value = "";
      if (fileChip) fileChip.hidden = true;
      if (uploadStatus) { uploadStatus.hidden = true; uploadStatus.innerHTML = ""; uploadStatus.classList.remove("is-error"); }
    });

    /* Chat */
    if (chatForm) chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      sendPrompt(chatInput ? chatInput.value : "");
    });
    if (quickWrap) {
      quickWrap.querySelectorAll("[data-action]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var action = btn.getAttribute("data-action");
          var map = {
            summarise: t("study.actionSummarise"),
            explain: t("study.actionExplain"),
            questions: t("study.actionQuestions"),
            translate: t("study.actionTranslate")
          };
          sendPrompt(map[action] || action);
        });
      });
    }
    if (clearChatBtn) clearChatBtn.addEventListener("click", function () {
      if (!chatThread) return;
      chatThread.innerHTML = "";
      addMessage("ai", t("study.welcome"));
      if (window.App.toast) window.App.toast(t("study.chatCleared"), "success", 1400);
    });

    /* Fullscreen */
    if (fullscreenBtn) fullscreenBtn.addEventListener("click", function () {
      setFullscreen(!state.fullscreen);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.fullscreen) {
        setFullscreen(false);
      }
      /* "/" focus search */
      if (e.key === "/" && !/input|textarea/i.test(e.target.tagName)) {
        e.preventDefault();
        switchTab("search");
        if (bookSearchInput) bookSearchInput.focus();
      }
      /* Ctrl/Cmd+Enter send */
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && document.activeElement === chatInput) {
        e.preventDefault();
        sendPrompt(chatInput.value);
      }
    });

    /* Language change */
    document.addEventListener("languagechange", function () {
      updateSourceMeta();
      updateCount();
      if (chatThread && chatThread.children.length <= 1) {
        chatThread.innerHTML = "";
        addMessage("ai", t("study.welcome"));
      }
      if (state.searchQuery) renderBookResults(state.searchQuery);
    });

    /* Year stamp */
    var yearEl = qs("#yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();