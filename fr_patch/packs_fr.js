(function (g) {
  "use strict";
  var PACK_FR = {
    /* Atelier Thème */
    "Atelier": "Atelier", "Atelier Tema": "Atelier Thème", "Theme Studio": "Atelier Thème", "Tema": "Thème", "Temi": "Thèmes",
    "Preset": "Préréglages", "Sfondo": "Arrière-plan", "Vetro": "Verre", "Sfocatura": "Flou", "Opacità": "Opacité",
    "Bordi": "Bordures", "Raggio": "Arrondi", "Ombre": "Ombres", "Accento": "Accent", "Colori": "Couleurs",
    "Testo": "Texte", "Carattere": "Police", "Esporta": "Exporter", "Importa": "Importer", "Applica": "Appliquer",
    "Ripristina": "Réinitialiser", "Salva": "Enregistrer", "Anteprima": "Aperçu", "Personalizzato": "Personnalisé",
    /* Living Icons */
    "Living Icons": "Icônes vivantes", "Icone vive": "Icônes vivantes", "Icone animate": "Icônes animées",
    "Animazione": "Animation", "Velocità": "Vitesse", "Intensità": "Intensité", "Bagliore": "Halo",
    "Dimensione": "Taille", "Stile icone": "Style d'icônes", "Attivo": "Actif", "Inattivo": "Inactif",
    /* Mixer */
    "Mixer": "Mixeur", "Audio": "Audio", "Volume": "Volume", "Muto": "Muet", "Sorgente": "Source",
    "Altoparlanti": "Enceintes", "Gruppi": "Groupes", "Riproduci": "Lecture", "Pausa": "Pause",
    "Successivo": "Suivant", "Precedente": "Précédent", "Bilanciamento": "Balance", "Bassi": "Graves", "Acuti": "Aigus",
    "Nessun lettore": "Aucun lecteur", "In riproduzione": "Lecture en cours", "Spento": "Éteint"
  };

  function translateNode(root) {
    if (!root) return;
    var D = Object.assign({}, (g.AuroraI18n && g.AuroraI18n.dict && g.AuroraI18n.dict.fr) || {}, PACK_FR);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === "STYLE" || p === "SCRIPT") continue;
      var raw = n.nodeValue, k = raw.replace(/\s+/g, " ").trim();
      if (k && D[k] !== undefined && D[k] !== k) n.nodeValue = raw.replace(raw.trim(), D[k]);
    }
    if (root.querySelectorAll) {
      root.querySelectorAll("[aria-label],[title],[placeholder]").forEach(function (e) {
        ["aria-label", "title", "placeholder"].forEach(function (a) {
          var v = e.getAttribute(a);
          if (v && D[v] !== undefined && D[v] !== v) e.setAttribute(a, D[v]);
        });
      });
    }
  }

  (g.AuroraGlassPacks = g.AuroraGlassPacks || []).push({
    id: "fr_packs_i18n",
    name: "FR Packs",
    version: "1.0.0",
    glass: "3.3.0",
    mount: function (api) {
      var root = (api && (api.root || api.shadowRoot || (api.host && api.host.shadowRoot))) ||
        (api && api.$ && api.$("#rooms") && api.$("#rooms").getRootNode()) || document;
      var raf = 0;
      function run() {
        if (raf) return;
        raf = requestAnimationFrame(function () { raf = 0; translateNode(root); });
      }
      var obs = new MutationObserver(run);
      obs.observe(root, { childList: true, subtree: true });
      run();
      return {
        show: run,
        destroy: function () { obs.disconnect(); if (raf) cancelAnimationFrame(raf); }
      };
    }
  });
})(window);
