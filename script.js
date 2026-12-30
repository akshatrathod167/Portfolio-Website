// Risograph Student Zine — "Issue 01: Starting from zero"
// Cover interactions:
//   1. Variable-width Anybody headline follows cursor / finger.
//   2. Pink & blue ink layers start misaligned, then snap into register.
//   3. Bright Resume sticker is draggable inside the cover; tap/click opens it.
// Inside spreads:
//   4. Renders dated entries from entries.js into #entries-list safely.
// Respects prefers-reduced-motion throughout.

(function () {
  var cover = document.getElementById("cover");
  var sticker = document.getElementById("resume-sticker");
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Misregistered risograph layers snap into register on load
  if (cover) {
    if (prefersReduced) {
      cover.classList.add("is-registered");
    } else {
      window.setTimeout(function () {
        cover.classList.add("is-registered");
      }, 280);
    }
  }

  // 2. Variable-width name stretches and squeezes following cursor or finger
  if (!prefersReduced && cover) {
    var root = document.documentElement;
    var targetWdth = 100;
    var targetWght = 850;
    var currentWdth = 100;
    var currentWght = 850;
    var rafId = null;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function tick() {
      currentWdth += (targetWdth - currentWdth) * 0.16;
      currentWght += (targetWght - currentWght) * 0.16;

      root.style.setProperty("--name-wdth", currentWdth.toFixed(1));
      root.style.setProperty("--name-wght", Math.round(currentWght));

      if (Math.abs(targetWdth - currentWdth) > 0.15 || Math.abs(targetWght - currentWght) > 0.5) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function setPointerTargets(clientX, clientY) {
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      var nx = clamp(clientX / w, 0, 1);
      var ny = clamp(clientY / h, 0, 1);

      // Left squeezes tall (wdth 55); right stretches wide (wdth 132)
      targetWdth = 55 + nx * 77;
      // Top is heavy block (wght 900); bottom is crisper (wght 620)
      targetWght = 900 - ny * 280;

      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    window.addEventListener(
      "pointermove",
      function (e) {
        if (sticker && sticker.classList.contains("is-dragging")) {
          return;
        }
        setPointerTargets(e.clientX, e.clientY);
      },
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      function (e) {
        if (!e.touches || !e.touches[0]) {
          return;
        }
        if (sticker && sticker.classList.contains("is-dragging")) {
          return;
        }
        setPointerTargets(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
  }

  // 3. Draggable bright Resume sticker scoped inside .cover; simple tap or click opens it
  if (sticker && cover) {
    var DRAG_THRESHOLD = 6;
    var activePointerId = null;
    var startX = 0;
    var startY = 0;
    var originX = 0;
    var originY = 0;
    var offsetX = 0;
    var offsetY = 0;
    var baseLeft = 0;
    var baseTop = 0;
    var stickerWidth = 0;
    var stickerHeight = 0;
    var didDrag = false;
    var suppressNextClick = false;
    var restRotate = 9;

    function applyStickerTransform(x, y, dragging) {
      var angle = dragging ? 4 : restRotate;
      sticker.style.transform = "translate(" + x + "px, " + y + "px) rotate(" + angle + "deg)";
    }

    sticker.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") {
        return;
      }
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      originX = offsetX;
      originY = offsetY;
      didDrag = false;

      var rect = sticker.getBoundingClientRect();
      baseLeft = rect.left - offsetX;
      baseTop = rect.top - offsetY;
      stickerWidth = rect.width;
      stickerHeight = rect.height;

      if (sticker.setPointerCapture) {
        try {
          sticker.setPointerCapture(e.pointerId);
        } catch (err) {
          // Ignore if browser rejects capture
        }
      }
    });

    sticker.addEventListener("pointermove", function (e) {
      if (e.pointerId !== activePointerId) {
        return;
      }
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;

      if (!didDrag && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        didDrag = true;
        sticker.classList.add("is-dragging");
      }

      if (didDrag) {
        var nextX = originX + dx;
        var nextY = originY + dy;

        // Clamp inside the cover spread bounds
        var cRect = cover.getBoundingClientRect();
        var pad = 6;
        var minX = (cRect.left + pad) - baseLeft;
        var maxX = (cRect.right - stickerWidth - pad) - baseLeft;
        var minY = (cRect.top + pad) - baseTop;
        var maxY = (cRect.bottom - stickerHeight - pad) - baseTop;

        offsetX = Math.max(minX, Math.min(maxX, nextX));
        offsetY = Math.max(minY, Math.min(maxY, nextY));
        applyStickerTransform(offsetX, offsetY, true);
      }
    });

    function endDrag(e) {
      if (e.pointerId !== activePointerId) {
        return;
      }
      if (didDrag) {
        suppressNextClick = true;
        sticker.classList.remove("is-dragging");
        applyStickerTransform(offsetX, offsetY, false);
        window.setTimeout(function () {
          suppressNextClick = false;
        }, 120);
      }
      activePointerId = null;
      if (sticker.releasePointerCapture) {
        try {
          sticker.releasePointerCapture(e.pointerId);
        } catch (err) {
          // Ignore
        }
      }
    }

    sticker.addEventListener("pointerup", endDrag);
    sticker.addEventListener("pointercancel", endDrag);

    sticker.addEventListener("click", function (e) {
      if (suppressNextClick) {
        e.preventDefault();
        suppressNextClick = false;
      }
    });
  }

  // 4. Render dated notebook entries from entries.js into Spread 02
  var listEl = document.getElementById("entries-list");
  var countEl = document.getElementById("entry-count");
  var entries = Array.isArray(window.NOTEBOOK_ENTRIES) ? window.NOTEBOOK_ENTRIES : [];

  if (countEl) {
    countEl.textContent = entries.length === 1 ? "01 ENTRY" : String(entries.length).padStart(2, "0") + " ENTRIES";
  }

  if (listEl) {
    if (entries.length === 0) {
      var empty = document.createElement("p");
      empty.className = "zine-empty";
      empty.textContent = "No entries logged yet.";
      listEl.appendChild(empty);
    } else {
      entries.forEach(function (entry) {
        var article = document.createElement("article");
        article.className = "zine-entry";

        var meta = document.createElement("div");
        meta.className = "zine-entry-meta";

        if (entry.id) {
          var idEl = document.createElement("span");
          idEl.className = "zine-entry-id";
          idEl.textContent = entry.id;
          meta.appendChild(idEl);
        }

        if (entry.date) {
          var timeEl = document.createElement("time");
          timeEl.className = "zine-entry-date";
          timeEl.setAttribute("datetime", entry.date);
          timeEl.textContent = entry.date;
          meta.appendChild(timeEl);
        }

        if (entry.tag) {
          var tagEl = document.createElement("span");
          tagEl.className = "zine-tag";
          tagEl.textContent = entry.tag;
          meta.appendChild(tagEl);
        }

        var body = document.createElement("div");
        body.className = "zine-entry-body";

        var titleEl = document.createElement("h3");
        titleEl.className = "zine-entry-title";
        titleEl.textContent = entry.title || "Untitled entry";
        body.appendChild(titleEl);

        if (entry.summary) {
          var summaryEl = document.createElement("p");
          summaryEl.className = "zine-entry-summary";
          summaryEl.textContent = entry.summary;
          body.appendChild(summaryEl);
        }

        if (Array.isArray(entry.links) && entry.links.length > 0) {
          var linksWrap = document.createElement("div");
          linksWrap.className = "zine-entry-links";

          entry.links.forEach(function (link) {
            if (link && link.url) {
              var a = document.createElement("a");
              a.className = "zine-entry-link";
              a.href = link.url;
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              a.textContent = (link.label || "Link") + " \u2197";
              linksWrap.appendChild(a);
            } else if (link && link.todo) {
              var todoEl = document.createElement("span");
              todoEl.className = "todo-tag todo-tag--inline";
              todoEl.textContent = link.todo;
              linksWrap.appendChild(todoEl);
            }
          });

          if (linksWrap.childNodes.length > 0) {
            body.appendChild(linksWrap);
          }
        }

        article.appendChild(meta);
        article.appendChild(body);
        listEl.appendChild(article);
      });
    }
  }
})();
