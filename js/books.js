/* ============================================================
   LMC — books.js
   Search, filter, sort and paginate over MockData.books.
   Pure functions — no DOM access. Backend-ready query shape:
   the `query` object maps 1:1 to future SQL WHERE clauses.
   ============================================================ */
(function (global) {
  "use strict";

  function getSource() {
    return (global.MockData && global.MockData.books) || [];
  }

  /* ---------------------------------------------------------
     NORMALISATION HELPERS
     --------------------------------------------------------- */
  function norm(s) {
    return (s == null ? "" : String(s)).trim().toLowerCase();
  }

  function contains(haystack, needle) {
    if (!needle) return true;
    return haystack.indexOf(needle) !== -1;
  }

  /** Case-insensitive equality. */
  function equals(a, b) {
    if (!b) return true;
    return norm(a) === norm(b);
  }

  /** Parse "1950" or "1950-2000" or "before 1900" style year filters. */
  function matchYear(bookYear, spec) {
    if (!spec) return true;
    var s = String(spec).trim();
    if (!s) return true;
    // Range "1980-2000"
    var range = s.match(/^(\d{4})\s*[-–]\s*(\d{4})$/);
    if (range) {
      var lo = parseInt(range[1], 10);
      var hi = parseInt(range[2], 10);
      return bookYear != null && bookYear >= lo && bookYear <= hi;
    }
    // Exact "1980"
    var exact = s.match(/^(\d{4})$/);
    if (exact) return bookYear === parseInt(exact[1], 10);
    // Prefix "198" -> 1980-1989
    if (/^\d{3}$/.test(s)) {
      var dec = parseInt(s, 10);
      return bookYear != null && Math.floor(bookYear / 10) === dec;
    }
    return true;
  }

  /* ---------------------------------------------------------
     INDIVIDUAL FIELD MATCHERS
     Each matcher receives (book, value) and returns boolean.
     Empty value => pass through (no constraint).
     --------------------------------------------------------- */
  var fieldMatchers = {
    title: function (b, v) {
      if (!v) return true;
      var n = norm(v);
      return contains(norm(b.areas.area1.mainTitle), n) ||
             contains(norm(b.areas.area1.subtitle), n) ||
             contains(norm(b.areas.area1.parallelTitle), n);
    },
    author: function (b, v) {
      if (!v) return true;
      var n = norm(v);
      return b.areas.area1.authors.some(function (a) { return contains(norm(a), n); }) ||
             b.areas.area1.contributors.some(function (a) { return contains(norm(a), n); });
    },
    isbn: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area8.isbn), norm(v).replace(/[-\s]/g, ""));
    },
    issn: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area8.issn), norm(v));
    },
    doi: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area8.doi), norm(v));
    },
    publisher: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area4.publisher), norm(v));
    },
    place: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area4.place), norm(v));
    },
    year: function (b, v) {
      return matchYear(b.year, v);
    },
    subject: function (b, v) {
      if (!v) return true;
      var n = norm(v);
      return b.subjects.some(function (s) { return contains(norm(s), n); });
    },
    series: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area6.seriesTitle), norm(v));
    },
    language: function (b, v) {
      if (!v) return true;
      return equals(b.language, v);
    },
    category: function (b, v) {
      if (!v) return true;
      return b.category === v;
    },
    subcategory: function (b, v) {
      if (!v) return true;
      return contains(norm(b.subcategory), norm(v));
    },
    contentForm: function (b, v) {
      if (!v) return true;
      return equals(b.areas.area0.contentForm, v);
    },
    mediaType: function (b, v) {
      if (!v) return true;
      return equals(b.areas.area0.mediaType, v);
    },
    carrierType: function (b, v) {
      if (!v) return true;
      return equals(b.areas.area0.carrierType, v);
    },
    shelf: function (b, v) {
      if (!v) return true;
      return contains(norm(b.shelfLocation), norm(v));
    },
    edition: function (b, v) {
      if (!v) return true;
      return contains(norm(b.areas.area2.editionStatement), norm(v));
    },
    notes: function (b, v) {
      if (!v) return true;
      var n = norm(v);
      var a = b.areas.area7;
      return contains(norm(a.generalNotes), n) ||
             contains(norm(a.bibliography), n) ||
             contains(norm(a.contentsNote), n) ||
             contains(norm(a.summary), n) ||
             contains(norm(a.otherNotes), n);
    },
    keywords: function (b, v) {
      if (!v) return true;
      var n = norm(v);
      return b.keywords.some(function (k) { return contains(norm(k), n); });
    },
    physical: function (b, v) {
      if (!v) return true;
      var n = norm(v);
      var a = b.areas.area5;
      return contains(norm(a.extent), n) ||
             contains(norm(a.illustrations), n) ||
             contains(norm(a.dimensions), n) ||
             contains(norm(a.physicalFormat), n);
    }
  };

  /* ---------------------------------------------------------
     FREE-TEXT MATCH
     A single string matched against the pre-built _searchIndex.
     Supports multiple tokens (all must match — AND semantics).
     --------------------------------------------------------- */
  function matchFreeText(book, text) {
    if (!text) return true;
    var tokens = norm(text).split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    return tokens.every(function (tok) {
      return book._searchIndex.indexOf(tok) !== -1;
    });
  }

  /* ---------------------------------------------------------
     SORT
     --------------------------------------------------------- */
  function sortBooks(items, sortBy, sortDir) {
    var dir = sortDir === "desc" ? -1 : 1;
    var sorted = items.slice();

    switch (sortBy) {
      case "title":
        sorted.sort(function (a, b) {
          return dir * a.displayTitle.localeCompare(b.displayTitle);
        });
        break;

      case "author":
        sorted.sort(function (a, b) {
          return dir * a.primaryAuthor.localeCompare(b.primaryAuthor);
        });
        break;

      case "date":
      case "dateAdded":
        sorted.sort(function (a, b) {
          var da = new Date(a.dateAdded).getTime();
          var db = new Date(b.dateAdded).getTime();
          return dir * (da - db);
        });
        break;

      case "year":
        sorted.sort(function (a, b) {
          return dir * ((a.year || 0) - (b.year || 0));
        });
        break;

      case "relevance":
      default:
        // Relevance: prefer available, then recent additions.
        sorted.sort(function (a, b) {
          var availDiff = (b.availableCopies > 0 ? 1 : 0) - (a.availableCopies > 0 ? 1 : 0);
          if (availDiff !== 0) return dir * availDiff;
          var da = new Date(a.dateAdded).getTime();
          var db = new Date(b.dateAdded).getTime();
          return dir * (db - da);
        });
        break;
    }

    return sorted;
  }

  /* ---------------------------------------------------------
     SEARCH
     @param {object} [query]
     @param {object} [options]
     @returns {{
       items: Array, total: number, page: number,
       pageSize: number, pages: number,
       query: object, appliedFilters: number
     }}
     --------------------------------------------------------- */
  function search(query, options) {
    query = query || {};
    options = options || {};

    var q = {
      freeText: query.freeText || "",
      title: query.title || "",
      author: query.author || "",
      isbn: query.isbn || "",
      issn: query.issn || "",
      doi: query.doi || "",
      publisher: query.publisher || "",
      place: query.place || "",
      year: query.year || "",
      subject: query.subject || "",
      series: query.series || "",
      language: query.language || "",
      category: query.category || "",
      subcategory: query.subcategory || "",
      contentForm: query.contentForm || "",
      mediaType: query.mediaType || "",
      carrierType: query.carrierType || "",
      shelf: query.shelf || "",
      edition: query.edition || "",
      notes: query.notes || "",
      keywords: query.keywords || "",
      physical: query.physical || "",
      availableOnly: !!query.availableOnly
    };

    var all = getSource();
    var applied = 0;

    var filtered = all.filter(function (book) {
      if (!matchFreeText(book, q.freeText)) return false;

      for (var field in fieldMatchers) {
        if (!Object.prototype.hasOwnProperty.call(fieldMatchers, field)) continue;
        var value = q[field];
        if (value) {
          if (!fieldMatchers[field](book, value)) return false;
        }
      }

      if (q.availableOnly && book.availableCopies <= 0) return false;

      return true;
    });

    // Count applied constraints (for UI "N filters active")
    Object.keys(q).forEach(function (k) {
      if (k === "availableOnly") {
        if (q[k]) applied++;
      } else if (q[k]) {
        applied++;
      }
    });

    // Sort
    var sortBy = options.sortBy || "relevance";
    var sortDir = options.sortDir || "desc";
    filtered = sortBooks(filtered, sortBy, sortDir);

    // Paginate
    var total = filtered.length;
    var pageSize = Math.max(1, parseInt(options.pageSize, 10) || 12);
    var pages = Math.max(1, Math.ceil(total / pageSize));
    var page = Math.max(1, Math.min(pages, parseInt(options.page, 10) || 1));
    var start = (page - 1) * pageSize;
    var items = filtered.slice(start, start + pageSize);

    return {
      items: items,
      total: total,
      page: page,
      pageSize: pageSize,
      pages: pages,
      query: q,
      appliedFilters: applied
    };
  }

  /* ---------------------------------------------------------
     CONVENIENCE HELPERS
     --------------------------------------------------------- */

  /** Get N featured / recommended books (available, recent). */
  function featured(limit) {
    var n = limit || 6;
    var all = getSource();
    return all
      .filter(function (b) { return b.availableCopies > 0; })
      .sort(function (a, b) {
        return new Date(b.dateAdded) - new Date(a.dateAdded);
      })
      .slice(0, n);
  }

  /** Recently added books. */
  function recentlyAdded(limit) {
    var n = limit || 6;
    return getSource().slice().sort(function (a, b) {
      return new Date(b.dateAdded) - new Date(a.dateAdded);
    }).slice(0, n);
  }

  /** Most borrowed — proxy: most copies available. */
  function popular(limit) {
    var n = limit || 6;
    return getSource().slice().sort(function (a, b) {
      return b.totalCopies - a.totalCopies;
    }).slice(0, n);
  }

  /** Related books by same category (excluding given id). */
  function related(bookId, limit) {
    var n = limit || 4;
    var target = global.MockData.getBookById(bookId);
    if (!target) return [];
    return getSource()
      .filter(function (b) { return b.id !== bookId && b.category === target.category; })
      .slice(0, n);
  }

  /** Suggested searches based on current catalogue titles/authors. */
  function suggestions(limit) {
    var n = limit || 5;
    var all = getSource();
    var pool = [];
    all.forEach(function (b) {
      pool.push(b.primaryAuthor);
      pool.push(b.areas.area1.mainTitle.split(":")[0].trim());
      b.keywords.forEach(function (k) { pool.push(k); });
    });
    // Unique
    var seen = {};
    var out = [];
    for (var i = 0; i < pool.length && out.length < n; i++) {
      var v = String(pool[i] || "").trim();
      if (!v) continue;
      var key = v.toLowerCase();
      if (seen[key]) continue;
      seen[key] = true;
      out.push(v);
    }
    return out;
  }

  /** Distinct values for select menus. */
  function facets() {
    var all = getSource();
    function unique(keyFn) {
      var s = {};
      all.forEach(function (b) {
        var v = keyFn(b);
        if (v) s[v] = true;
      });
      return Object.keys(s).sort();
    }
    return {
      categories: (global.MockData && global.MockData.categories || []).map(function (c) { return c.slug; }),
      languages: unique(function (b) { return b.language; }),
      contentForms: unique(function (b) { return b.areas.area0.contentForm; }),
      mediaTypes: unique(function (b) { return b.areas.area0.mediaType; }),
      carrierTypes: unique(function (b) { return b.areas.area0.carrierType; }),
      publishers: unique(function (b) { return b.areas.area4.publisher; }),
      years: unique(function (b) { return b.year; })
    };
  }

  global.Books = {
    search: search,
    featured: featured,
    recentlyAdded: recentlyAdded,
    popular: popular,
    related: related,
    suggestions: suggestions,
    facets: facets
  };
})(window);