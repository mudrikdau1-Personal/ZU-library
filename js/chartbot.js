/* ============================================================
   chatbot.js — floating help bot (interaction only)
   Button + panel already exist in the HTML of each page.
   This file only wires up:
     • open / close the panel
     • send / reply
   ============================================================ */
(function () {
  "use strict";

  /* Guard: skip admin pages */
  if (/\/admin\//.test(window.location.pathname)) return;

  function getLang() {
    try { return (window.Language && window.Language.get && window.Language.get()) || "en"; }
    catch (e) { return "en"; }
  }
  function txt(en, sw) { return getLang() === "sw" ? sw : en; }

  /* ---- Knowledge base ---- */
  var KB = [
    { k: ["hello","hi","hey","habari","mambo","hujambo","start"],
      en: "Hello! I'm the Zanzibar University Library assistant. Ask me about opening hours, borrowing, finding a book, the AI Study Assistant, or contacting the library.",
      sw: "Habari! Mimi ni msaidizi wa Maktaba ya Chuo Kikuu cha Zanzibar. Niulize kuhusu saa za kufungua, ukopaji, kutafuta kitabu, Msaidizi wa Masomo wa AI, au kuwasiliana na maktaba." },
    { k: ["hours","open","close","time","saa","kufungua","kufunga","muda"],
      en: "Opening hours:\n• Mon – Fri: 08:00 – 20:00\n• Sat: 09:00 – 16:00\n• Sun: Closed\n\nThe digital library and AI Study Assistant are available 24/7 online.",
      sw: "Saa za kufungua:\n• Jumatatu – Ijumaa: 08:00 – 20:00\n• Jumamosi: 09:00 – 16:00\n• Jumapili: Imefungwa\n\nMaktaba ya kidijitali na Msaidizi wa Masomo wa AI vinapatikana mtandaoni saa 24." },
    { k: ["borrow","loan","issue","return","kukopa","mkopo","kurudisha"],
      en: "To borrow: 1) find the book in the catalogue; 2) visit the library with your university ID; 3) if it shows 'Available', the front desk can issue it to you.",
      sw: "Kukopa: 1) tafuta kitabu kwenye orodha; 2) tembelea maktaba na kitambulisho cha chuo; 3) kikiwa 'Kinapatikana', dawati la mbele linaweza kukikopesha." },
    { k: ["catalogue","catalog","search","find","book","books","orodha","tafuta","kitabu","vitabu"],
      en: "Search the full catalogue from the big search bar on the homepage, or from the results page with filters by category, availability, and sort.",
      sw: "Tafuta orodha kamili kwenye upau wa utafutaji wa ukurasa wa nyumbani, au kwenye ukurasa wa matokeo kwa vichujio vya kundi, upataji, na kupanga." },
    { k: ["ai","assistant","study","summar","explain","revision","msaidizi","masomo","muhtasari"],
      en: "The AI Study Assistant can summarise a chapter, explain concepts, generate revision questions, and translate to Kiswahili. Open 'Study with AI' from the menu.",
      sw: "Msaidizi wa Masomo wa AI anaweza kufanya muhtasari wa sura, kueleza dhana, kutengeneza maswali ya marudio, na kutafsiri kwa Kiswahili. Fungua 'Soma na AI' kutoka kwenye menyu." },
    { k: ["upload","pdf","file","document","pakia","faili","hati"],
      en: "On the Study with AI page, use the 'Upload a document' tab. PDF, TXT, MD and CSV up to 10 MB are supported.",
      sw: "Kwenye ukurasa wa Soma na AI, tumia kichupo cha 'Pakia hati'. PDF, TXT, MD na CSV hadi 10 MB vinakubaliwa." },
    { k: ["contact","email","phone","reach","wasiliana","barua","simu"],
      en: "Email: library@zu.ac.tz\nStudy support: study@zu.ac.tz\nPhone: +255 774 000 000\n\nOr use the Contact page on this site.",
      sw: "Barua pepe: library@zu.ac.tz\nMsaada wa masomo: study@zu.ac.tz\nSimu: +255 774 000 000\n\nAu tumia ukurasa wa Mawasiliano." },
    { k: ["where","location","address","mahali","wapi","anwani","campus"],
      en: "The library is at Zanzibar University, Tunguu, Zanzibar, Tanzania.",
      sw: "Maktaba iko Chuo Kikuu cha Zanzibar, Tunguu, Zanzibar, Tanzania." },
    { k: ["account","sign up","sign in","register","member","akaunti","sajili","mwanachama"],
      en: "You don't need an account to search or use the AI Study Assistant. To borrow books, visit the library with your university ID.",
      sw: "Huhitaji akaunti kutafuta au kutumia Msaidizi wa Masomo wa AI. Kukopa vitabu, tembelea maktaba na kitambulisho cha chuo." },
    { k: ["admin","staff","msimamizi","wafanyakazi"],
      en: "Admin access is for library staff only. Open the site menu → Admin at the bottom.",
      sw: "Ufikiaji wa msimamizi ni wa wafanyakazi wa maktaba pekee. Fungua menyu ya tovuti → Msimamizi chini." },
    { k: ["thank","thanks","asante","shukrani"],
      en: "You're welcome! Ask anything else.",
      sw: "Karibu! Uliza kitu kingine chochote." }
  ];

  function findAnswer(text) {
    var q = String(text || "").toLowerCase();
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var s = 0;
      for (var j = 0; j < KB[i].k.length; j++) {
        if (q.indexOf(KB[i].k[j]) !== -1) s += KB[i].k[j].length;
      }
      if (s > bestScore) { bestScore = s; best = KB[i]; }
    }
    return bestScore >= 2 ? best : null;
  }

  /* ---- Wire up the existing DOM ---- */
  function init() {
    var launcher = document.getElementById("cbLauncher");
    var panel = document.getElementById("cbPanel");
    if (!launcher || !panel) {
      /* Nothing to wire — the HTML block is missing on this page. */
      console.warn("[chatbot] launcher/panel not found in DOM");
      return;
    }

    var body = document.getElementById("cbBody");
    var form = document.getElementById("cbForm");
    var input = document.getElementById("cbInput");
    var send = document.getElementById("cbSend");
    var closeBtn = document.getElementById("cbClose");

    var greeted = false;

    function open() {
      panel.classList.add("is-open");
      if (!greeted) {
        greeted = true;
        addMsg("bot", txt(
          "Hi! I'm the library assistant. Ask me about opening hours, borrowing, finding books, the AI Study Assistant, or contacting the library.",
          "Habari! Mimi ni msaidizi wa maktaba. Niulize kuhusu saa za kufungua, ukopaji, kutafuta vitabu, Msaidizi wa Masomo wa AI, au kuwasiliana na maktaba."
        ));
      }
      setTimeout(function () { input.focus(); }, 100);
    }
    function close() { panel.classList.remove("is-open"); }
    function toggle() { panel.classList.contains("is-open") ? close() : open(); }

    function addMsg(role, text) {
      var wrap = document.createElement("div");
      wrap.className = "cb-msg cb-msg--" + role;
      var av = document.createElement("div");
      av.className = "cb-msg__avatar";
      if (role === "bot") {
        var img = document.createElement("img");
        img.src = (function () {
          var p = window.location.pathname, d = (p.match(/\//g) || []).length;
          if (d >= 3) return "../../assets/logo.png";
          if (d === 2) return "../assets/logo.png";
          return "assets/logo.png";
        })();
        img.alt = "";
        img.addEventListener("error", function () { av.textContent = "AI"; });
        av.appendChild(img);
      } else {
        av.textContent = "You";
      }
      var bubble = document.createElement("div");
      bubble.className = "cb-msg__bubble";
      bubble.textContent = text;
      wrap.appendChild(av);
      wrap.appendChild(bubble);
      body.appendChild(wrap);
      body.scrollTop = body.scrollHeight;
    }

    function addTyping() {
      var wrap = document.createElement("div");
      wrap.className = "cb-msg cb-msg--bot";
      wrap.innerHTML =
        '<div class="cb-msg__avatar" style="background:#E4F3EA;color:#0F6B3E;">AI</div>' +
        '<div class="cb-msg__bubble"><span class="cb-typing"><span></span><span></span><span></span></span></div>';
      body.appendChild(wrap);
      body.scrollTop = body.scrollHeight;
      return wrap;
    }

    function sendMessage() {
      var text = (input.value || "").trim();
      if (!text) return;
      addMsg("user", text);
      input.value = "";
      send.classList.remove("is-active");

      var typing = addTyping();
      setTimeout(function () {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        var entry = findAnswer(text);
        var reply = entry
          ? (getLang() === "sw" ? entry.sw : entry.en)
          : txt(
              "Sorry, I'm not sure about that. Try asking about opening hours, borrowing, finding a book, the AI Study Assistant, or contact.",
              "Samahani, sikuwa na uhakika. Jaribu kuuliza kuhusu saa za kufungua, ukopaji, kutafuta kitabu, Msaidizi wa Masomo wa AI, au mawasiliano."
            );
        addMsg("bot", reply);
      }, 500);
    }

    launcher.addEventListener("click", toggle);
    closeBtn.addEventListener("click", close);
    form.addEventListener("submit", function (e) { e.preventDefault(); sendMessage(); });
    input.addEventListener("input", function () {
      send.classList.toggle("is-active", !!input.value.trim());
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-open")) close();
    });

    console.log("[chatbot] ready — button visible on this page");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();