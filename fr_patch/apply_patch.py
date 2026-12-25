import json
import re
from pathlib import Path

BASE = Path("custom_components/aurora_glass")
PATCH = Path("fr_patch")

# 1. Copier translations/fr.json
fr_src = PATCH / "translations_fr.json"
if fr_src.exists():
    (BASE / "translations" / "fr.json").write_text(fr_src.read_text(encoding="utf-8"), encoding="utf-8")

# 2. Ajouter "fr": "Français" dans translations/en.json (et it.json si présent) sans erreur JSON
for lang_file in ["en.json", "it.json"]:
    p = BASE / "translations" / lang_file
    if p.exists():
        data = json.loads(p.read_text(encoding="utf-8"))
        opts = data.setdefault("selector", {}).setdefault("language", {}).setdefault("options", {})
        opts["fr"] = "Français"
        p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# 3. Ajouter "fr" dans const.py
const_path = BASE / "const.py"
if const_path.exists():
    txt = const_path.read_text(encoding="utf-8")
    if '"fr"' not in txt and "'fr'" not in txt:
        txt = re.sub(
            r'(LANGUAGES\s*=\s*\[[^\]]*?)\]',
            r'\1, "fr"]',
            txt
        )
        const_path.write_text(txt, encoding="utf-8")

# 4. Patcher aurora-v3.js (localisation automatique du fichier dans le dépôt)
js_candidates = list(BASE.rglob("aurora-v3.js"))
if not js_candidates:
    raise FileNotFoundError("aurora-v3.js introuvable dans custom_components/aurora_glass")

js_path = js_candidates[0]
js = js_path.read_text(encoding="utf-8")

# 4a. Initiales des jours en français pour le graphique Énergie 14 jours
old_wd = 'wd = T.lang === "en" ? ["S", "M", "T", "W", "T", "F", "S"] : ["D", "L", "M", "M", "G", "V", "S"]'
new_wd = 'wd = T.lang === "en" ? ["S", "M", "T", "W", "T", "F", "S"] : T.lang === "fr" ? ["D", "L", "M", "M", "J", "V", "S"] : ["D", "L", "M", "M", "G", "V", "S"]'
if old_wd in js:
    js = js.replace(old_wd, new_wd)

# 4b. Injection du bloc lingua_fr.js avant /* ---- pacchetti.js ---- */
lingua_fr = PATCH / "lingua_fr.js"
marker = "/* ---- pacchetti.js ---- */"
if lingua_fr.exists() and marker in js and "/* FR_PATCH_LINGUA */" not in js:
    js = js.replace(
        "var DICT = { en: EN };",
        "/* FR_PATCH_LINGUA */\n" + lingua_fr.read_text(encoding="utf-8")
    )

# 4c. Ajout en fin de fichier des modules autonomes (Packs FR + Vue compacte Phase 2)
for mod_name, tag in [("packs_fr.js", "/* FR_PATCH_PACKS */"), ("aurora_compact.js", "/* FR_PATCH_COMPACT */")]:
    mod_file = PATCH / mod_name
    if mod_file.exists() and tag not in js:
        js += f"\n\n{tag}\n" + mod_file.read_text(encoding="utf-8") + "\n"

js_path.write_text(js, encoding="utf-8")
print(f"Patch appliqué avec succès sur {js_path}")
