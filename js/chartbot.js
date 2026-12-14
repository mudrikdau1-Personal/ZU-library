/* ============================================================
   chatbot.js — professional floating help bot
   - Real knowledge base for the Zanzibar University Library
   - Works in EN / SW via localStorage "zu_lang" (same as language.js)
   - Skips admin pages
   - Builds the button + panel, then wires everything
   ============================================================ */
(function () {
  "use strict";

  /* Skip admin pages */
  if (/\/admin\//.test(window.location.pathname)) return;

  /* ---------- Language helpers ---------- */
  function getLang() {
    try {
      var v = localStorage.getItem("zu_lang");
      return v === "sw" ? "sw" : "en";
    } catch (e) { return "en"; }
  }
  function txt(en, sw) { return getLang() === "sw" ? sw : en; }

  /* ---------- Logo path from current page depth ---------- */
  function logoSrc() {
    var p = window.location.pathname;
    var depth = (p.match(/\//g) || []).length;
    if (depth >= 3) return "../../assets/logo.png";
    if (depth === 2) return "../assets/logo.png";
    return "assets/logo.png";
  }

  /* ---------- Knowledge base ---------- */
  var KB = [
    {
      k: ["hello","hi","hey","habari","mambo","hujambo","salama","start","begin"],
      en: "Hello! I'm the Zanzibar University Library assistant. I can help you with opening hours, borrowing, finding a book, the AI Study Assistant, subject categories, or how to contact the library. What would you like to know?",
      sw: "Habari! Mimi ni msaidizi wa Maktaba ya Chuo Kikuu cha Zanzibar. Naweza kukusaidia kuhusu saa za kufungua, ukopaji, kutafuta kitabu, Msaidizi wa Masomo wa AI, makundi ya masomo, au jinsi ya kuwasiliana na maktaba. Ungependa kujua nini?"
    },
    {
      k: ["hours","open","close","time","saa","kufungua","kufunga","muda","opening","schedule"],
      en: "Opening hours:\n• Monday – Friday: 08:00 – 20:00\n• Saturday: 09:00 – 16:00\n• Sunday: Closed\n\nThe digital library and AI Study Assistant are available 24/7 online.",
      sw: "Saa za kufungua:\n• Jumatatu – Ijumaa: 08:00 – 20:00\n• Jumamosi: 09:00 – 16:00\n• Jumapili: Imefungwa\n\nMaktaba ya kidijitali na Msaidizi wa Masomo wa AI vinapatikana mtandaoni saa 24."
    },
    {
      k: ["location","address","where","located","mahali","wapi","anwani","campus","tunguu"],
      en: "The library is at Zanzibar University, Tunguu, Zanzibar, Tanzania. For directions from the main gate, ask at the university reception.",
      sw: "Maktaba iko Chuo Kikuu cha Zanzibar, Tunguu, Zanzibar, Tanzania. Kwa maelekezo kutoka geti kuu, uliza mapokezi ya chuo."
    },
    {
      k: ["contact","email","phone","call","reach","wasiliana","barua","simu","nambari"],
      en: "You can reach the library team at:\n• Email: library@zu.ac.tz\n• Study support: study@zu.ac.tz\n• Phone: +255 774 000 000\n\nOr use the Contact page on this site — we reply within 1–2 working days.",
      sw: "Unaweza kuwasiliana na timu ya maktaba kupitia:\n• Barua pepe: library@zu.ac.tz\n• Msaada wa masomo: study@zu.ac.tz\n• Simu: +255 774 000 000\n\nAu tumia ukurasa wa Mawasiliano kwenye tovuti hii — hujibu ndani ya siku 1–2 za kazi."
    },
    {
      k: ["borrow","loan","issue","return","renew","kukopa","mkopo","kurudisha","kuhuisha"],
      en: "To borrow a book:\n1. Find it in the catalogue — search by title, author, ISBN, subject, or keywords.\n2. Visit the physical library with your university ID.\n3. If the book shows 'Available', the front desk can issue it to you.\n\nLoan periods and renewal are handled in person.",
      sw: "Kukopa kitabu:\n1. Kitafute kwenye orodha — tafuta kwa kichwa, mwandishi, ISBN, somo, au maneno muhimu.\n2. Tembelea maktaba halisi ukiwa na kitambulisho cha chuo.\n3. Ikiwa kitabu kimewekwa 'Kinapatikana', dawati la mbele linaweza kukikopesha.\n\nMuda wa mkopo na uhuishaji hufanywa ana kwa ana."
    },
    {
      k: ["available","availability","copies","status","stock","inapatikana","nakala","hali","imekopwa"],
      en: "Every search result shows an availability pill: 'Available' (green) or 'On loan' (amber). If a book is on loan, ask at the front desk to be added to the wait list.",
      sw: "Kila tokeo la utafutaji linaonyesha hali: 'Kinapatikana' (kijani) au 'Vimekopwa' (njano). Ikiwa kitabu kimekopwa, uliza dawati la mbele ili kuongezwa kwenye orodha ya kusubiri."
    },
    {
      k: ["catalogue","catalog","search","find","book","books","orodha","tafuta","kitabu","vitabu"],
      en: "You can search the full catalogue from:\n• The big search bar on the homepage\n• The Search results page (with filters by category, availability, and sort)\n• The 'Search a book' tab on the Study with AI page\n\nSearch by title, author, ISBN, subject, publisher, year, or keywords.",
      sw: "Unaweza kutafuta orodha kamili kupitia:\n• Upau mkubwa wa utafutaji kwenye ukurasa wa nyumbani\n• Ukurasa wa Matokeo ya utafutaji (na vichujio vya kundi, upataji, na kupanga)\n• Kichupo cha 'Tafuta kitabu' kwenye ukurasa wa Soma na AI\n\nTafuta kwa kichwa, mwandishi, ISBN, somo, mchapishaji, mwaka, au maneno muhimu."
    },
    {
      k: ["category","categories","subject","subjects","kundi","makundi","somo","masomo","discipline"],
      en: "The catalogue is organised by subject areas such as Law, Business, Education, Computer Science, Health Sciences, Agriculture, Literature, Mathematics, Social Sciences, Natural Sciences, Engineering, and more. Filter by category on the results page, or click a category chip on the homepage.",
      sw: "Orodha imepangwa kwa maeneo ya masomo kama Sheria, Biashara, Elimu, Sayansi ya Kompyuta, Sayansi ya Afya, Kilimo, Fasihi, Hisabati, Sayansi ya Jamii, Sayansi Asilia, Uhandisi, na zaidi. Chuja kwa kundi kwenye ukurasa wa matokeo, au bofya chip ya kundi kwenye ukurasa wa nyumbani."
    },
    {
      k: ["ai","study","assistant","summarise","summarize","explain","translate","questions","quiz","revision","msaidizi","masomo","muhtasari","eleza","maswali","tafsiri"],
      en: "The AI Study Assistant helps you:\n• Summarise a chapter or your notes\n• Explain concepts simply\n• Generate revision questions\n• Translate explanations to Kiswahili\n\nOpen Study with AI from the menu. Search a book, upload a PDF or TXT, or paste text — then start asking questions. No account needed.",
      sw: "Msaidizi wa Masomo wa AI hukusaidia:\n• Kufanya muhtasari wa sura au maelezo yako\n• Kueleza dhana kwa urahisi\n• Kutengeneza maswali ya marudio\n• Kutafsiri maelezo kwa Kiswahili\n\nFungua Soma na AI kutoka kwenye menyu. Tafuta kitabu, pakia PDF au TXT, au bandika maandishi — kisha anza kuuliza maswali. Hakuna akaunti inayohitajika."
    },
    {
      k: ["upload","file","document","pdf","txt","pakia","faili","hati"],
      en: "On the Study with AI page, the 'Upload a document' tab accepts PDF, TXT, MD, and CSV files up to 10 MB. Drop the file or click to browse — the text is extracted and loaded as the AI's source. PDF text is extracted automatically.",
      sw: "Kwenye ukurasa wa Soma na AI, kichupo cha 'Pakia hati' kinakubali faili za PDF, TXT, MD, na CSV hadi 10 MB. Dondosha faili au bofya kuchagua — maandishi hutolewa na kupakiwa kama chanzo cha AI. Maandishi ya PDF hutolewa kiotomatiki."
    },
    {
      k: ["fullscreen","full screen","maximize","expand","skrini","kamili","panua"],
      en: "On the Study with AI page, click the expand icon in the chat header to make the chat take the whole screen. Press Escape or click the icon again to go back to the split view.",
      sw: "Kwenye ukurasa wa Soma na AI, bofya aikoni ya kupanua kwenye kichwa cha gumzo ili gumzo lichukue skrini nzima. Bonyeza Escape au bofya aikoni tena kurudi kwenye mwonekano wa kugawanyika."
    },
    {
      k: ["account","sign up","sign in","login","register","member","akaunti","sajili","ingia","mwanachama"],
      en: "You don't need an account to search the catalogue or use the AI Study Assistant. To borrow physical books, visit the library with your university ID — membership is handled at the front desk. Admin access is separate and reserved for library staff.",
      sw: "Huhitaji akaunti kutafuta kwenye orodha au kutumia Msaidizi wa Masomo wa AI. Kukopa vitabu halisi, tembelea maktaba ukiwa na kitambulisho cha chuo — uanachama hushughulikiwa dawati la mbele. Ufikiaji wa msimamizi ni tofauti na umehifadhiwa kwa wafanyakazi wa maktaba."
    },
    {
      k: ["admin","administrator","staff","dashboard","msimamizi","wafanyakazi","dashibodi"],
      en: "Admin access is for library staff only. Open the site menu and click 'Admin' at the bottom — then sign in with a staff email and password. If you're a staff member and need access, contact library@zu.ac.tz.",
      sw: "Ufikiaji wa msimamizi ni wa wafanyakazi wa maktaba pekee. Fungua menyu ya tovuti na bofya 'Msimamizi' chini — kisha ingia kwa barua pepe ya mfanyakazi na nenosiri. Ikiwa wewe ni mfanyakazi na unahitaji ufikiaji, wasiliana na library@zu.ac.tz."
    },
    {
      k: ["language","english","swahili","kiswahili","lugha","kiingereza","change language"],
      en: "This site is available in English and Kiswahili. Use the EN / SW toggle in the header (or inside the menu on mobile) to switch. The AI Study Assistant can also translate explanations to Kiswahili.",
      sw: "Tovuti hii inapatikana kwa Kiingereza na Kiswahili. Tumia kitufe cha EN / SW kwenye kichwa (au ndani ya menyu kwenye simu) kubadilisha. Msaidizi wa Masomo wa AI anaweza pia kutafsiri maelezo kwa Kiswahili."
    },
    {
      k: ["contact form","message","send message","fomu","ujumbe","tuma"],
      en: "Use the Contact page to send us a message. Fill in your name, email, subject, and message, and the library team will reply within 1–2 working days. You can also email library@zu.ac.tz directly.",
      sw: "Tumia ukurasa wa Mawasiliano kututumia ujumbe. Jaza jina, barua pepe, kichwa, na ujumbe wako, na timu ya maktaba itakujibu ndani ya siku 1–2 za kazi. Unaweza pia kutuma barua pepe moja kwa moja kwa library@zu.ac.tz."
    },
    {
      k: ["about","history","university","mission","kuhusu","historia","chuo","dhamira"],
      en: "The Zanzibar University Digital Library brings the university's academic collection online — searchable, borrowable, and paired with an AI study assistant. Visit the About page to read about our mission, collection, and milestones.",
      sw: "Maktaba ya Kidijitali ya Chuo Kikuu cha Zanzibar inaleta mkusanyiko wa kitaaluma wa chuo mtandaoni — unaotafutika, unaokopwa, na unaoambatana na msaidizi wa masomo wa AI. Tembelea ukurasa wa Kuhusu kusoma kuhusu dhamira yetu, mkusanyiko, na hatua muhimu."
    },
    {
      k: ["thank","thanks","asante","shukrani","ok","okay","great","nice"],
      en: "You're welcome! If you need anything else, just ask.",
      sw: "Karibu! Ikiwa unahitaji kitu kingine, uliza tu."
    },
    {
      k: ["bye","goodbye","kwaheri","see you","later"],
      en: "Goodbye! Come back anytime you need help with the library.",
      sw: "Kwaheri! Rudi wakati wowote unapohitaji msaada na maktaba."
    }
  ];

  function findAnswer(text) {
    var q = String(text || "").toLowerCase();
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var s = 0;
      for (var j = 0; j < KB[i].k.length; j++) {
        var idx = q.indexOf(KB[i].k[j]);
        while (idx !== -1) {
          s += Math.max(1, KB[i].k[j].length - 2);
          idx = q.indexOf(KB[i].k[j], idx + KB[i].k[j].length);
        }
      }
      if (s > bestScore) { bestScore = s; best = KB[i]; }
    }
    return bestScore >= 2 ? best : null;
  }

  function fallback() {
    return txt(
      "Sorry, I'm not sure about that one. Try asking about: opening hours, borrowing, finding a book, the AI Study Assistant, subject categories, or how to contact us.",
      "Samahani, sikuwa na uhakika na swali lako. Unaweza kuniuliza kuhusu: saa za kufungua, ukopaji, utafutaji wa vitabu, Msaidizi wa Masomo wa AI, makundi ya masomo, au mawasiliano."
    );
  }

  /* ============================================================
     BUILD DOM
     ============================================================ */
  function build() {
    var launcher = document.createElement("button");
    launcher.id = "cbLauncher";
    launcher.className = "cb-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open help chat");
    launcher.innerHTML =
      '<img class="cb-launcher__logo" src="' + logoSrc() + '" alt="">' +
      '<svg class="cb-launcher__fallback" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' +
      '</svg>' +
      '<span class="cb-launcher__pulse" aria-hidden="true"></span>';
    launcher.querySelector(".cb-launcher__logo").addEventListener("error", function () {
      launcher.classList.add("is-fallback");
    });

    var panel = document.createElement("div");
    panel.id = "cbPanel";
    panel.className = "cb-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Help chat");
    panel.innerHTML =
      '<div class="cb-head">' +
        '<div class="cb-head__avatar"><img src="' + logoSrc() + '" alt=""></div>' +
        '<div class="cb-head__info">' +
          '<div class="cb-head__title">' + txt("Library help", "Msaada wa maktaba") + '</div>' +
          '<div class="cb-head__status">' + txt("Online · replies instantly", "Mtandaoni · hujibu papo hapo") + '</div>' +
        '</div>' +
        '<button class="cb-head__close" id="cbClose" type="button" aria-label="Close chat">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
            '<path d="m6 6 12 12M18 6 6 18"/>' +
          '</svg>' +
        '</button>' +
      '</div>' +
      '<div class="cb-body" id="cbBody"></div>' +
      '<div class="cb-quick" id="cbQuick"></div>' +
      '<form class="cb-form" id="cbForm">' +
        '<input id="cbInput" type="text" autocomplete="off" placeholder="' +
          txt("Ask me anything about the library…", "Niulize lolote kuhusu maktaba…") +
        '">' +
        '<button id="cbSend" type="submit" aria-label="Send">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
            '<path d="M22 2 11 13"/>' +
            '<path d="M22 2 15 22l-4-9-9-4 20-7z"/>' +
          '</svg>' +
        '</button>' +
      '</form>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    return { launcher: launcher, panel: panel };
  }

  /* ============================================================
     RENDERING
     ============================================================ */
  var els = {};
  var state = { open: false, greeted: false };

  function addMsg(role, text) {
    var wrap = document.createElement("div");
    wrap.className = "cb-msg cb-msg--" + role;
    var av = document.createElement("div");
    av.className = "cb-msg__avatar";
    if (role === "bot") {
      var img = document.createElement("img");
      img.src = logoSrc();
      img.alt = "";
      img.onerror = function () { av.textContent = "AI"; };
      av.appendChild(img);
    } else {
      av.textContent = "You";
    }
    var bubble = document.createElement("div");
    bubble.className = "cb-msg__bubble";
    bubble.textContent = text;
    wrap.appendChild(av);
    wrap.appendChild(bubble);
    els.body.appendChild(wrap);
    els.body.scrollTop = els.body.scrollHeight;
  }

  function addTyping() {
    var wrap = document.createElement("div");
    wrap.className = "cb-msg cb-msg--bot";
    wrap.innerHTML =
      '<div class="cb-msg__avatar"><img src="' + logoSrc() + '" alt=""></div>' +
      '<div class="cb-msg__bubble"><span class="cb-typing"><span></span><span></span><span></span></span></div>';
    els.body.appendChild(wrap);
    els.body.scrollTop = els.body.scrollHeight;
    return wrap;
  }

  function renderChips(keys) {
    if (!els.quick) return;
    if (!keys || !keys.length) { els.quick.innerHTML = ""; return; }
    els.quick.innerHTML = keys.map(function (key) {
      var map = {
        hours:   { en: "Opening hours",  sw: "Saa za kufungua" },
        borrow:  { en: "How to borrow",  sw: "Jinsi ya kukopa" },
        find:    { en: "Find a book",    sw: "Tafuta kitabu" },
        ai:      { en: "AI Assistant",   sw: "Msaidizi wa AI" },
        contact: { en: "Contact",        sw: "Mawasiliano" }
      };
      var m = map[key];
      if (!m) return "";
      return '<button class="cb-quick__chip" type="button" data-chip="' + key + '">' +
        txt(m.en, m.sw) + '</button>';
    }).join("");
    els.quick.querySelectorAll("[data-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var k = btn.getAttribute("data-chip");
        var prompts = {
          hours: txt("hours", "saa za kufungua"),
          borrow: txt("borrow", "kukopa"),
          find: txt("find a book", "tafuta kitabu"),
          ai: txt("ai study assistant", "msaidizi wa masomo ai"),
          contact: txt("contact", "mawasiliano")
        };
        els.input.value = prompts[k] || k;
        send();
      });
    });
  }

  /* ============================================================
     OPEN / CLOSE / SEND
     ============================================================ */
  function open() {
    if (!els.panel) return;
    state.open = true;
    els.panel.classList.add("is-open");
    if (!state.greeted) {
      state.greeted = true;
      addMsg("bot", txt(
        "Hi! I'm the library assistant. Ask me about opening hours, borrowing, finding books, the AI Study Assistant, or contacting the library.",
        "Habari! Mimi ni msaidizi wa maktaba. Niulize kuhusu saa za kufungua, ukopaji, kutafuta vitabu, Msaidizi wa Masomo wa AI, au kuwasiliana na maktaba."
      ));
      renderChips(["hours", "borrow", "find", "ai", "contact"]);
    }
    setTimeout(function () { els.input.focus(); }, 120);
  }

  function close() {
    if (!els.panel) return;
    state.open = false;
    els.panel.classList.remove("is-open");
  }

  function toggle() {
    state.open ? close() : open();
  }

  function send() {
    var text = (els.input.value || "").trim();
    if (!text) return;
    addMsg("user", text);
    els.input.value = "";
    els.send.classList.remove("is-active");
    renderChips([]);

    var typing = addTyping();
    setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      var entry = findAnswer(text);
      var reply = entry ? (getLang() === "sw" ? entry.sw : entry.en) : fallback();
      addMsg("bot", reply);
      renderChips(["hours", "borrow", "find", "ai", "contact"]);
    }, 500 + Math.random() * 300);
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function init() {
    var dom = build();
    els.launcher = dom.launcher;
    els.panel = dom.panel;
    els.body = document.getElementById("cbBody");
    els.quick = document.getElementById("cbQuick");
    els.form = document.getElementById("cbForm");
    els.input = document.getElementById("cbInput");
    els.send = document.getElementById("cbSend");
    els.close = document.getElementById("cbClose");

    els.launcher.addEventListener("click", toggle);
    els.close.addEventListener("click", close);
    els.form.addEventListener("submit", function (e) {
      e.preventDefault();
      send();
    });
    els.input.addEventListener("input", function () {
      els.send.classList.toggle("is-active", !!els.input.value.trim());
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.open) close();
    });

    /* Language change: redraw header labels + greeting if only one message */
    document.addEventListener("languagechange", function () {
      var title = els.panel.querySelector(".cb-head__title");
      var status = els.panel.querySelector(".cb-head__status");
      if (title) title.textContent = txt("Library help", "Msaada wa maktaba");
      if (status) status.textContent = txt("Online · replies instantly", "Mtandaoni · hujibu papo hapo");
      if (els.input) els.input.placeholder = txt("Ask me anything about the library…", "Niulize lolote kuhusu maktaba…");
      /* Redraw greeting if the thread only has the greeting */
      if (state.open && els.body.children.length <= 1) {
        els.body.innerHTML = "";
        state.greeted = false;
        addMsg("bot", txt(
          "Hi! I'm the library assistant. Ask me about opening hours, borrowing, finding books, the AI Study Assistant, or contacting the library.",
          "Habari! Mimi ni msaidizi wa maktaba. Niulize kuhusu saa za kufungua, ukopaji, kutafuta vitabu, Msaidizi wa Masomo wa AI, au kuwasiliana na maktaba."
        ));
        state.greeted = true;
        renderChips(["hours", "borrow", "find", "ai", "contact"]);
      }
    });

    console.log("[chatbot] ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();