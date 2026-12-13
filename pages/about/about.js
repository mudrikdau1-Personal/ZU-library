/* ============================================================
   about.js — Reveal + counters + timeline
   ============================================================ */
(function () {
  "use strict";

  var qsa = window.App.qsa;
  var qs = window.App.qs;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = qsa(".reveal");
    if (!els.length) return;

    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Numbers count-up ---------- */
  function initCounters() {
    var counters = qsa("[data-count]");
    if (!counters.length) return;

    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduceMotion) {
        el.textContent = format(target);
        return;
      }
      var start = 0;
      var duration = 1400;
      var startTime = null;

      function step(ts) {
        if (startTime === null) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        var value = Math.round(start + (target - start) * eased);
        el.textContent = format(value);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = format(target);
      }
      requestAnimationFrame(step);
    }

    function format(n) {
      return n.toLocaleString("en-US");
    }

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Timeline draw ---------- */
  function initTimeline() {
    var timeline = qs("#timeline");
    if (!timeline) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      timeline.classList.add("is-drawn");
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          timeline.classList.add("is-drawn");
          io.unobserve(timeline);
        }
      });
    }, { threshold: 0.2 });

    io.observe(timeline);
  }

  function boot() {
    initReveal();
    initCounters();
    initTimeline();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();