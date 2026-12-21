import json
import os
import re
from pathlib import Path

ROOT = Path(r"<REPO>/materials\slidev-v2")
SLIDES_MD = ROOT / "slides.md"
COMP_DIR = ROOT / "components"
PUB_DIR = ROOT / "public"

text = SLIDES_MD.read_text(encoding="utf-8")

# Parse Slidev slides properly:
# Slidev starts with global frontmatter (--- ... ---) followed by slide 1 content,
# then subsequent slides separated by \n---\n, optionally starting with per-slide frontmatter ending in \n---\n.
lines = text.splitlines()
slides = []
i = 0
n = len(lines)

def is_sep(line):
    return line.strip() == "---"

# First slide has global frontmatter
assert is_sep(lines[0]), "slides.md must start with ---"
i = 1
fm = []
while i < n and not is_sep(lines[i]):
    fm.append(lines[i])
    i += 1
i += 1  # skip closing ---

cur_fm = "\n".join(fm)
cur_body = []

while i < n:
    if is_sep(lines[i]):
        # Commit current slide
        slides.append((cur_fm, "\n".join(cur_body)))
        i += 1
        # Check if next block is frontmatter (key: value lines before next ---)
        # Look ahead for next ---
        j = i
        has_fm = False
        while j < n and not is_sep(lines[j]):
            j += 1
        # Heuristic: frontmatter block has only empty/yaml key:val/comment lines and is followed by ---
        candidate = lines[i:j]
        if j < n and candidate and all(
            (not ln.strip()) or re.match(r"^[A-Za-z0-9_-]+\s*:", ln) or ln.startswith("  ") or ln.startswith("#")
            for ln in candidate
        ):
            cur_fm = "\n".join(candidate)
            i = j + 1
        else:
            cur_fm = ""
        cur_body = []
    else:
        cur_body.append(lines[i])
        i += 1

if cur_body or cur_fm:
    slides.append((cur_fm, "\n".join(cur_body)))

print(f"Total parsed slides: {len(slides)}")

# Extract per-slide metadata
records = []
total_clicks = 0
total_note_clicks = 0
issues = []

# All component files
comp_files = {p.stem: p for p in COMP_DIR.glob("*.vue")}
used_comps = set()

for idx, (fm_str, body_str) in enumerate(slides, start=1):
    # Parse YAML frontmatter keys
    def get_fm(key):
        m = re.search(rf"^{key}\s*:\s*(.*)$", fm_str, re.M)
        return m.group(1).strip().strip("'\"") if m else None

    layout = get_fm("layout") or ("cover" if idx == 1 else "default")
    clicks_val = get_fm("clicks")
    clicks = int(clicks_val) if clicks_val is not None else 0
    folio = get_fm("folio")
    title = get_fm("title")
    section = get_fm("section")

    # Find component tags in body (outside HTML comment)
    comment_match = list(re.finditer(r"<!--(.*?)-->", body_str, re.S))
    notes = comment_match[-1].group(1).strip() if comment_match else ""
    body_no_notes = re.sub(r"<!--.*?-->", "", body_str, flags=re.S).strip()

    comp_tags = re.findall(r"<([A-Z][A-Za-z0-9]+)\b", body_no_notes)
    for c in comp_tags:
        used_comps.add(c)
        if c not in comp_files:
            issues.append(f"P{idx:02d}: missing component file {c}.vue")

    # Count [click] markers in notes
    note_clicks = len(re.findall(r"\[click\]", notes))
    # Also check notes header Pxx
    note_first = notes.splitlines()[0].strip() if notes else ""
    p_tag = f"P{idx:02d}"
    expected_folio = None if idx == 1 else p_tag
    if folio != expected_folio:
        issues.append(f"P{idx:02d}: frontmatter folio={folio} != {expected_folio}")

    # Inspect component step handling
    comp_step_info = []
    for c in comp_tags:
        if c in comp_files:
            ctext = comp_files[c].read_text(encoding="utf-8")
            uses_clicks = ("$clicks" in ctext) or ("useSlideContext" in ctext)
            # Extract numeric comparisons against step
            nums = sorted(set(int(x) for x in re.findall(r"\bstep\s*(?:===|==|>=|<=|>|<|!==|!=)\s*(\d+)", ctext)))
            max_step_ref = max(nums) if nums else (1 if re.search(r"\bstep\b", ctext) and uses_clicks else 0)
            comp_step_info.append({
                "component": c,
                "uses_clicks": uses_clicks,
                "step_nums": nums,
                "max_step_ref": max_step_ref,
            })
            if clicks > 0 and not uses_clicks:
                issues.append(f"P{idx:02d}: clicks={clicks} but {c}.vue does not reference $clicks")
            if clicks == 0 and uses_clicks:
                issues.append(f"P{idx:02d}: clicks=0 but {c}.vue references $clicks")
            if clicks > 0 and nums and max(nums) > clicks:
                issues.append(f"P{idx:02d}: {c}.vue checks step={max(nums)} > clicks={clicks}")

    if clicks != note_clicks:
        issues.append(f"P{idx:02d}: clicks={clicks} != note [click] count={note_clicks}")

    total_clicks += clicks
    total_note_clicks += note_clicks

    # Split notes by [click]
    note_segments = [s.strip() for s in re.split(r"\[click\]", notes)]

    records.append({
        "slide": idx,
        "page": p_tag,
        "folio": folio,
        "layout": layout,
        "section": section,
        "title": title,
        "clicks": clicks,
        "states": clicks + 1,
        "note_clicks": note_clicks,
        "note_segments_count": len(note_segments),
        "note_header": note_first,
        "components": comp_tags,
        "comp_step_info": comp_step_info,
        "notes_full": notes,
        "note_segments": note_segments,
    })

print(f"Total clicks: {total_clicks}, Total [click] markers: {total_note_clicks}, Total states: {len(slides) + total_clicks}")
print(f"Total components in dir: {len(comp_files)}, Used components: {len(used_comps)}, Unused: {sorted(set(comp_files) - used_comps)}")

# Check all Vue components and layouts for:
# 1. unitless SVG font-size (font-size="14" without px, or style="font-size:14" without px)
# 2. UnoCSS conflicting utility classes on SVG/HTML
# 3. Asset href/src references pointing to /art/... or /practicum/... or /...
unitless_fs = []
asset_refs = []
missing_assets = []
unocss_suspects = []

for vue_path in list(COMP_DIR.glob("*.vue")) + list((ROOT / "layouts").glob("*.vue")):
    vtext = vue_path.read_text(encoding="utf-8")
    for lineno, line in enumerate(vtext.splitlines(), 1):
        # Unitless font-size attribute or CSS style
        for m in re.finditer(r'font-size\s*=\s*["\'](\d+(?:\.\d+)?)["\']', line):
            unitless_fs.append((vue_path.name, lineno, m.group(0)))
        for m in re.finditer(r'font-size\s*:\s*(\d+(?:\.\d+)?)\s*(?:[;"\'}]|$)', line):
            unitless_fs.append((vue_path.name, lineno, m.group(0)))
        # Asset refs
        for m in re.finditer(r'(?:href|src)\s*=\s*["\'](/[^"\'#?]+)', line):
            ref = m.group(1)
            asset_refs.append((vue_path.name, lineno, ref))
            target = PUB_DIR / ref.lstrip("/")
            if not target.exists():
                missing_assets.append((vue_path.name, lineno, ref))
        # UnoCSS conflict check: class="..." with text- / p- / m- / w- / h- / flex / grid?
        for m in re.finditer(r'class\s*=\s*["\']([^"\']+)["\']', line):
            cls_tokens = m.group(1).split()
            for tok in cls_tokens:
                if re.match(r"^(text|font|leading|tracking|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|w|h|flex|grid|gap|bg|border|rounded)-", tok):
                    unocss_suspects.append((vue_path.name, lineno, tok))

# Also check data/*.ts or data/*.js for asset refs
data_dir = ROOT / "data"
if data_dir.exists():
    for dp in data_dir.rglob("*"):
        if dp.is_file():
            dtext = dp.read_text(encoding="utf-8")
            for lineno, line in enumerate(dtext.splitlines(), 1):
                for m in re.finditer(r'["\'](/(?:practicum|art)/[^"\'#?]+)["\']', line):
                    ref = m.group(1)
                    asset_refs.append((f"data/{dp.name}", lineno, ref))
                    if not (PUB_DIR / ref.lstrip("/")).exists():
                        missing_assets.append((f"data/{dp.name}", lineno, ref))

# Inventory public assets
pub_art = sorted(p.name for p in (PUB_DIR / "art").glob("*")) if (PUB_DIR / "art").exists() else []
pub_prac = sorted(p.name for p in (PUB_DIR / "practicum").glob("*")) if (PUB_DIR / "practicum").exists() else []
pub_root = sorted(p.name for p in PUB_DIR.glob("*") if p.is_file())

print(f"Unitless SVG/CSS font-size matches: {len(unitless_fs)}", unitless_fs[:10])
print(f"Missing public assets: {len(missing_assets)}", missing_assets)
print(f"UnoCSS utility-like classes found: {len(unocss_suspects)}", unocss_suspects[:10])
print(f"Public root files ({len(pub_root)}): {pub_root}")
print(f"Public art assets ({len(pub_art)}): {pub_art}")
print(f"Public practicum assets ({len(pub_prac)}): {len(pub_prac)} files")
print(f"Structure issues ({len(issues)}):")
for iss in issues:
    print("  ISSUE:", iss)

out_path = Path(r"<VERIFY_WORKDIR>\a01_structure.json")
out_path.write_text(json.dumps({
    "total_slides": len(slides),
    "total_clicks": total_clicks,
    "total_note_clicks": total_note_clicks,
    "total_states": len(slides) + total_clicks,
    "unitless_fs": unitless_fs,
    "missing_assets": missing_assets,
    "unocss_suspects": unocss_suspects,
    "pub_root": pub_root,
    "pub_art": pub_art,
    "pub_prac": pub_prac,
    "issues": issues,
    "slides": records,
}, ensure_ascii=False, indent=2), encoding="utf-8")
print("Saved full structure JSON to:", out_path)
