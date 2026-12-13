/* ============================================================
   LMC — storage.js
   Namespaced, fault-tolerant localStorage wrapper.
   All demo persistence in the app flows through this module.
   ============================================================ */
(function (global) {
  "use strict";

  var NS = "lmc:"; // Library Management & Catalogue namespace

  /** @returns {boolean} */
  function isAvailable() {
    try {
      var t = "__lmc_test__";
      window.localStorage.setItem(t, "1");
      window.localStorage.removeItem(t);
      return true;
    } catch (e) {
      return false;
    }
  }

  var available = isAvailable();

  /** In-memory fallback so the app still works if storage is blocked. */
  var memory = Object.create(null);

  function key(k) {
    return NS + k;
  }

  /**
   * Read a JSON value.
   * @param {string} k
   * @param {*} fallback
   */
  function get(k, fallback) {
    var raw;
    try {
      raw = available ? window.localStorage.getItem(key(k)) : memory[key(k)];
    } catch (e) {
      raw = null;
    }
    if (raw == null) return fallback === undefined ? null : fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback === undefined ? null : fallback;
    }
  }

  /**
   * Write a JSON value.
   * @param {string} k
   * @param {*} value
   * @returns {boolean} success
   */
  function set(k, value) {
    var raw;
    try {
      raw = JSON.stringify(value);
    } catch (e) {
      return false;
    }
    try {
      if (available) window.localStorage.setItem(key(k), raw);
      else memory[key(k)] = raw;
      return true;
    } catch (e) {
      // Quota exceeded or blocked — fall back to memory
      memory[key(k)] = raw;
      return false;
    }
  }

  /** Remove a single key. */
  function remove(k) {
    try {
      if (available) window.localStorage.removeItem(key(k));
      else delete memory[key(k)];
    } catch (e) {
      delete memory[key(k)];
    }
  }

  /** Remove all app-namespaced keys (leaves unrelated keys alone). */
  function clearAll() {
    try {
      if (available) {
        var toDelete = [];
        for (var i = 0; i < window.localStorage.length; i++) {
          var kk = window.localStorage.key(i);
          if (kk && kk.indexOf(NS) === 0) toDelete.push(kk);
        }
        toDelete.forEach(function (kk) {
          window.localStorage.removeItem(kk);
        });
      }
      memory = Object.create(null);
    } catch (e) {
      memory = Object.create(null);
    }
  }

  /**
   * Read-modify-write helper for arrays.
   * @param {string} k
   * @param {(arr:Array)=>Array} mutator
   * @param {Array} [initial=[]]
   */
  function updateArray(k, mutator, initial) {
    var arr = get(k, initial || []);
    if (!Array.isArray(arr)) arr = initial || [];
    var next = mutator(arr.slice());
    set(k, next);
    return next;
  }

  global.Storage = {
    isAvailable: function () {
      return available;
    },
    get: get,
    set: set,
    remove: remove,
    clearAll: clearAll,
    updateArray: updateArray,
    NS: NS
  };
})(window);