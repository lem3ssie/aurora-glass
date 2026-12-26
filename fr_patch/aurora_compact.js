(function (g) {
  "use strict";
  var CSS = [
    ".ag-bar{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin:-4px 0 12px}",
    ".ag-toggle{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:inherit;font:600 12.5px/1 system-ui,-apple-system,sans-serif;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:background .2s,transform .15s}",
    ".ag-toggle:active{transform:scale(.96)}",
    ".ag-toggle[aria-pressed='true']{background:var(--a1,#7C5CFF);border-color:transparent;color:#fff}",
    "#rooms.ag-compact{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))!important;gap:12px!important}",
    "@media(max-width:480px){#rooms.ag-compact{grid-template-columns:1fr!important}}",
    "@media(min-width:481px) and (max-width:960px){#rooms.ag-compact{grid-template-columns:repeat(2,1fr)!important}}",
    "#rooms.ag-compact .card.room{grid-column:auto!important;cursor:pointer;padding:14px 16px!important;transition:transform .16s ease,border-color .2s ease;user-select:none;-webkit-tap-highlight-color:transparent}",
    "#rooms.ag-compact .card.room:active{transform:scale(.98)}",
    "#rooms.ag-compact .card.room.ag-lit{border-color:color-mix(in srgb,var(--room,#8B5CF6) 55%,rgba(255,255,255,.2))!important}",
    "#rooms.ag-compact .card.room .room-body{display:none!important}",
    "#rooms.ag-compact .card.room .room-head{margin-bottom:8px!important}",
    ".ag-meta{display:none;align-items:center;gap:8px;margin:4px 0 8px;font-size:12px;opacity:.78;flex-wrap:wrap}",
    "#rooms.ag-compact .ag-meta{display:flex}",
    ".ag-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.09)}",
    ".ag-pill.alert{background:rgba(239,68,68,.25);color:#fca5a5}",
    ".ag-chev{display:none;margin-left:4px;opacity:.55;font-size:18px;line-height:1}",
    "#rooms.ag-compact .ag-chev{display:inline-flex}",
    /* Feuille coulissante façon iOS */
    ".ag-scrim{position:fixed;inset:0;z-index:9998;background:rgba(4,6,16,.58);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .26s ease}",
    ".ag-scrim.open{opacity:1;pointer-events:auto}",
    ".ag-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9999;max-width:720px;margin:0 auto;max-height:84vh;display:flex;flex-direction:column;border-radius:24px 24px 0 0;background:rgba(18,22,38,.94);backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px);border:1px solid rgba(255,255,255,.14);border-bottom:none;box-shadow:0 -16px 48px rgba(0,0,0,.45);transform:translateY(105%);transition:transform .32s cubic-bezier(.22,1,.36,1);padding-bottom:env(safe-area-inset-bottom,12px);color:inherit}",
    ":host([data-theme='light']) .ag-sheet{background:rgba(246,248,255,.95);border-color:rgba(0,0,0,.08)}",
    ".ag-sheet.open{transform:translateY(0)}",
    "@media(min-width:900px){.ag-sheet{bottom:24px;border-radius:24px;border-bottom:1px solid rgba(255,255,255,.14);max-height:80vh}}",
    ".ag-grab{width:40px;height:4px;border-radius:99px;background:rgba(255,255,255,.28);margin:10px auto 4px;flex-shrink:0}",
    ".ag-sh-head{display:flex;align-items:center;gap:10px;padding:8px 18px 12px;border-bottom:1px solid rgba(255,255,255,.09)}",
    ".ag-sh-head h3{margin:0;font-size:18px;font-weight:700;flex:1}",
    ".ag-sh-cnt{font-size:13px;opacity:.75;font-weight:600}",
    ".ag-sh-close{width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,.12);color:inherit;font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center}",
    ".ag-sh-body{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 18px 22px;flex:1}",
    ".ag-sh-body .room-body{display:grid!important}"
  ].join("");

  (g.AuroraGlassPacks = g.AuroraGlassPacks || []).push({
    id: "aurora_compact_sheet",
    name: "Vue compacte",
    version: "1.0.0",
    glass: "3.3.0",
    css: CSS,
    mount: function (api) {
      var root = (api && (api.root || api.shadowRoot || (api.host && api.host.shadowRoot))) ||
        (api && api.$ && api.$("#rooms") && api.$("#rooms").getRootNode()) || document;
      var roomsEl = root.querySelector("#rooms");
      if (!roomsEl) return {};

      var compact = localStorage.getItem("aurora-v3-compact") === "1";
      var activeCard = null, activeBody = null;

      /* Bouton de bascule Vue complète / Vue compacte */
      var bar = document.createElement("div");
      bar.className = "ag-bar";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ag-toggle";
      bar.appendChild(btn);
      roomsEl.parentNode.insertBefore(bar, roomsEl);

      /* Feuille coulissante */
      var scrim = document.createElement("div");
      scrim.className = "ag-scrim";
      var sheet = document.createElement("div");
      sheet.className = "ag-sheet";
      sheet.setAttribute("role", "dialog");
      sheet.setAttribute("aria-modal", "true");
      sheet.innerHTML = '<div class="ag-grab"></div><div class="ag-sh-head"><span class="r-ico ag-sh-ico"></span><h3 class="ag-sh-title"></h3><span class="ag-sh-cnt"></span><button type="button" class="ag-sh-close" aria-label="Fermer">×</button></div><div class="ag-sh-body"></div>';
      var mountTarget = root.body || root;
      mountTarget.appendChild(scrim);
      mountTarget.appendChild(sheet);

      var shIco = sheet.querySelector(".ag-sh-ico"),
          shTitle = sheet.querySelector(".ag-sh-title"),
          shCnt = sheet.querySelector(".ag-sh-cnt"),
          shBody = sheet.querySelector(".ag-sh-body"),
          shClose = sheet.querySelector(".ag-sh-close");

      function updateSummaries() {
        roomsEl.querySelectorAll(".card.room").forEach(function (card) {
          var head = card.querySelector(".room-head");
          if (head && !head.querySelector(".ag-chev")) {
            var ch = document.createElement("span");
            ch.className = "ag-chev";
            ch.textContent = "›";
            head.appendChild(ch);
          }
          var meta = card.querySelector(".ag-meta");
          if (!meta) {
            meta = document.createElement("div");
            meta.className = "ag-meta";
            var barEl = card.querySelector(".bar");
            card.insertBefore(meta, barEl || card.querySelector(".room-body"));
          }
          var body = (card === activeCard && activeBody) ? activeBody : card.querySelector(".room-body");
          if (!body) return;
          var lit = body.querySelectorAll(".orb[data-on='1']").length;
          card.classList.toggle("ag-lit", lit > 0);
          var pills = [];
          var tEl = body.querySelector(".tsens .t-val");
          if (tEl && tEl.textContent && tEl.textContent !== "—" && tEl.textContent !== "n.d.") {
            pills.push('<span class="ag-pill">🌡 ' + tEl.textContent + "</span>");
          }
          var cvOpen = body.querySelectorAll(".cv-row.is-open").length;
          var cvTot = body.querySelectorAll(".cv-row").length;
          if (cvTot) pills.push('<span class="ag-pill">🪟 ' + cvOpen + "/" + cvTot + "</span>");
          if (body.querySelector(".smk-on")) pills.push('<span class="ag-pill alert">⚠ Alerte</span>');
          var html = pills.join("");
          if (meta.dataset.sig !== html) { meta.dataset.sig = html; meta.innerHTML = html; }
          if (card === activeCard) {
            var cnt = card.querySelector(".count");
            if (cnt) shCnt.textContent = cnt.textContent;
          }
        });
      }

      function openSheet(card) {
        if (activeCard === card) return;
        closeSheet();
        var body = card.querySelector(".room-body");
        if (!body) return;
        activeCard = card;
        activeBody = body;
        var roomCol = card.style.getPropertyValue("--room");
        if (roomCol) sheet.style.setProperty("--room", roomCol);
        var ico = card.querySelector(".room-head .r-ico");
        shIco.innerHTML = ico ? ico.innerHTML : "";
        var h3 = card.querySelector(".room-head h3");
        shTitle.textContent = h3 ? h3.textContent : "";
        var cnt = card.querySelector(".count");
        shCnt.textContent = cnt ? cnt.textContent : "";
        shBody.appendChild(body);
        shBody.scrollTop = 0;
        scrim.classList.add("open");
        sheet.classList.add("open");
      }

      function closeSheet() {
        if (!activeCard || !activeBody) return;
        activeCard.appendChild(activeBody);
        activeCard = null;
        activeBody = null;
        scrim.classList.remove("open");
        sheet.classList.remove("open");
      }

      function setCompact(val) {
        compact = !!val;
        if (!compact) closeSheet();
        roomsEl.classList.toggle("ag-compact", compact);
        btn.setAttribute("aria-pressed", compact ? "true" : "false");
        btn.textContent = compact ? "⊞ Vue complète" : "▤ Vue compacte";
        try { localStorage.setItem("aurora-v3-compact", compact ? "1" : "0"); } catch (e) {}
        updateSummaries();
      }

      btn.addEventListener("click", function () { setCompact(!compact); });
      roomsEl.addEventListener("click", function (e) {
        if (!compact) return;
        var card = e.target.closest(".card.room");
        if (!card) return;
        e.preventDefault();
        e.stopPropagation();
        openSheet(card);
      });
      scrim.addEventListener("click", closeSheet);
      shClose.addEventListener("click", closeSheet);

      /* Geste glisser vers le bas sur iPhone */
      var sy = 0;
      sheet.addEventListener("touchstart", function (e) { if (shBody.scrollTop <= 0) sy = e.touches[0].clientY; else sy = 0; }, { passive: true });
      sheet.addEventListener("touchend", function (e) { if (sy && e.changedTouches[0].clientY - sy > 75) closeSheet(); sy = 0; }, { passive: true });
      var onKey = function (e) { if (e.key === "Escape") closeSheet(); };
      document.addEventListener("keydown", onKey);

      /* Hook pour l'app iOS Xcode (Phase 3) */
      g.AuroraCompact = { set: setCompact, get: function () { return compact; }, toggle: function () { setCompact(!compact); }, close: closeSheet };
      setCompact(compact);

      return {
        hass: updateSummaries,
        show: function (v) { if (v !== "home") closeSheet(); updateSummaries(); },
        destroy: function () {
          closeSheet();
          document.removeEventListener("keydown", onKey);
          bar.remove(); scrim.remove(); sheet.remove();
        }
      };
    }
  });
})(window);
