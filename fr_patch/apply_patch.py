import json
import re
from pathlib import Path

BASE = Path("custom_components/aurora_glass")
PATCH = Path("fr_patch")

# 1. Copier translations/fr.json
fr_src = PATCH / "translations_fr.json"
if fr_src.exists():
    (BASE / "translations" / "fr.json").write_text(fr_src.read_text(encoding="utf-8"), encoding="utf-8")

# 2. Ajouter "fr": "Français" dans translations/en.json et it.json
for lang_file in ["en.json", "it.json"]:
    p = BASE / "translations" / lang_file
    if p.exists():
        data = json.loads(p.read_text(encoding="utf-8"))
        data.setdefault("selector", {}).setdefault("language", {}).setdefault("options", {})["fr"] = "Français"
        p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# 3. Ajouter "fr" dans const.py
const_path = BASE / "const.py"
if const_path.exists():
    txt = const_path.read_text(encoding="utf-8")
    if '"fr"' not in txt and "'fr'" not in txt:
        txt = re.sub(r'(LANGUAGES\s*=\s*\[[^\]]*?)\]', r'\1, "fr"]', txt)
        const_path.write_text(txt, encoding="utf-8")

# 4. Patcher aurora-v3.js
js_path = next(BASE.rglob("aurora-v3.js"))
js = js_path.read_text(encoding="utf-8")

# 4a. Injection du dictionnaire FR (lingua_fr.js)
lingua_fr = PATCH / "lingua_fr.js"
if lingua_fr.exists() and "/* FR_PATCH_LINGUA */" not in js:
    pattern = r'var DICT = \{ en: EN \};[\s\S]*?\}\)\(window\);\s*(?=/\* ---- pacchetti\.js ---- \*/)'
    repl = "/* FR_PATCH_LINGUA */\n" + lingua_fr.read_text(encoding="utf-8") + "\n\n"
js, n = re.subn(pattern, lambda _m: repl, js, count=1)

    if n == 0:
        raise RuntimeError("Bloc lingua.js introuvable dans aurora-v3.js")

# 4b. Bonus FR : initiales jours, modes climat, helper prix énergie
js = js.replace(
    'wd = T.lang === "en" ? ["S", "M", "T", "W", "T", "F", "S"] : ["D", "L", "M", "M", "G", "V", "S"]',
    'wd = T.lang === "en" ? ["S", "M", "T", "W", "T", "F", "S"] : T.lang === "fr" ? ["D", "L", "M", "M", "J", "V", "S"] : ["D", "L", "M", "M", "G", "V", "S"]'
)
old_it = 'function it(k) { if (T.lang !== "en" && !CL_IT[k] && CL_IT2[String(k).toLowerCase()]) return CL_IT2[String(k).toLowerCase()]; if (T.lang === "en") { var s = String(k).replace(/([a-z])([A-Z])/g, "$1-$2").replace(/_/g, " ").toLowerCase(); return k === "none" ? "Normal" : s.charAt(0).toUpperCase() + s.slice(1); } return CL_IT[k] || k; }'
new_it = 'var CL_FR = { auto: "Auto", low: "Faible", lowmid: "Moyenne-basse", medium: "Moyenne", middle: "Moyenne", mid: "Moyenne", highmid: "Moyenne-haute", high: "Élevée", highest: "Maximale", lowest: "Minimale", up: "Haut", upmid: "Mi-haut", downmid: "Mi-bas", down: "Bas", left: "Gauche", leftmid: "Centre-gauche", rightmid: "Centre-droite", right: "Droite", none: "Normal", quiet: "Silencieux", silent: "Silencieux", powerful: "Puissant", turbo: "Turbo", eco: "Éco", boost: "Boost", comfort: "Confort", sleep: "Nuit", away: "Absent", on: "Allumé", off: "Éteint", vertical: "Vertical", horizontal: "Horizontal", both: "Les deux", swing: "Oscillant", home: "Présent", activity: "Activité" }; function it(k) { var lo = String(k).toLowerCase(); if (T.lang === "fr") return CL_FR[lo] || k; if (T.lang === "it") return CL_IT[k] || CL_IT2[lo] || k; var s = String(k).replace(/([a-z])([A-Z])/g, "$1-$2").replace(/_/g, " ").toLowerCase(); return k === "none" ? "Normal" : s.charAt(0).toUpperCase() + s.slice(1); }'
js = js.replace(old_it, new_it)
js = js.replace(
    'if (T.lang === "en") ENT.energy.price = "input_number.energy_price";',
    'if (T.lang === "en") ENT.energy.price = "input_number.energy_price"; else if (T.lang === "fr") ENT.energy.price = "input_number.prix_energie";'
)

# 4c. Ajout des modules autonomes (Packs FR + Vue compacte Phase 2)
for mod_name, tag in [("packs_fr.js", "/* FR_PATCH_PACKS */"), ("aurora_compact.js", "/* FR_PATCH_COMPACT */")]:
    mod_file = PATCH / mod_name
    if mod_file.exists() and tag not in js:
        js += f"\n\n{tag}\n" + mod_file.read_text(encoding="utf-8") + "\n"

js_path.write_text(js, encoding="utf-8")
print(f"Patch v3.10+ appliqué sur {js_path}")
