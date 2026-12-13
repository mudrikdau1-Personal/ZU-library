/* ============================================================
   loader.js — book-opening page loader.
   Include on every page:
     <div class="page-loader" id="pageLoader" aria-hidden="true">
       <div class="page-loader__book">
         <div class="page-loader__page page-loader__page--left"></div>
         <div class="page-loader__page page-loader__page--right"></div>
         <div class="page-loader__spine"></div>
       </div>
       <p class="page-loader__label">Opening the library…</p>
     </div>
     <script src="../js/loader.js"></script>  (or js/loader.js on index)
   ============================================================ */
(function () {
  "use strict";

  function initLoader() {
    var loader = document.getElementById("pageLoader");
    if (!loader) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var minShow = reduce ? 0 : 550;
    var start = Date.now();

    function hide() {
      var wait = Math.max(0, minShow - (Date.now() - start));
      setTimeout(function () {
        loader.classList.add("is-hidden");
        setTimeout(function () { loader.hidden = true; }, 420);
      }, wait);
    }

    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });

    /* Safety: never keep the loader longer than 2.5s */
    setTimeout(hide, 2500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLoader);
  } else {
    initLoader();
  }
})();