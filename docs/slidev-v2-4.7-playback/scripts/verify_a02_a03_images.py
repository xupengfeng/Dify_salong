import json
from pathlib import Path
from PIL import Image, ImageChops
import math

SCRATCH = Path(r"<VERIFY_WORKDIR>")
A02_DIR = SCRATCH / "a02_forward"
A03_DIR = SCRATCH / "a03_reverse"
FROZEN_DIR = Path(r"<REPO>/docs\slidev-v2-4.7-layout\renders")

a02 = json.loads((SCRATCH / "a02_ledger.json").read_text(encoding="utf-8"))
a03 = json.loads((SCRATCH / "a03_ledger.json").read_text(encoding="utf-8"))

def compare_images(p1, p2):
    im1 = Image.open(p1).convert("RGB")
    im2 = Image.open(p2).convert("RGB")
    if im1.size != im2.size:
        return {"size_mismatch": [im1.size, im2.size], "rmse": 999.0, "diff_pct": 100.0}
    diff = ImageChops.difference(im1, im2)
    hist = diff.histogram()
    # hist has 256*3 bins
    sq_sum = 0
    total_vals = im1.size[0] * im1.size[1] * 3
    for ch in range(3):
        for v in range(256):
            sq_sum += hist[ch * 256 + v] * (v * v)
    rmse = math.sqrt(sq_sum / total_vals)
    # Count pixels where any channel diff > 12 (ignoring JPEG/AA tiny noise)
    gray = diff.convert("L")
    gh = gray.histogram()
    sig_pixels = sum(gh[13:])
    diff_pct = (sig_pixels / (im1.size[0] * im1.size[1])) * 100.0
    return {"rmse": round(rmse, 4), "diff_pct": round(diff_pct, 4)}

fwd_vs_rev = []
fwd_vs_frozen = []
rev_outliers = []
frozen_diffs = []

for st in a02["states"]:
    fn = st["imgFile"]
    c_rev = compare_images(A02_DIR / fn, A03_DIR / fn)
    c_rev["file"] = fn
    fwd_vs_rev.append(c_rev)
    if c_rev["rmse"] > 1.5 or c_rev["diff_pct"] > 0.2:
        rev_outliers.append(c_rev)

    fr_path = FROZEN_DIR / fn
    if fr_path.exists():
        c_fr = compare_images(A02_DIR / fn, fr_path)
        c_fr["file"] = fn
        fwd_vs_frozen.append(c_fr)
        if c_fr["rmse"] > 1.5 or c_fr["diff_pct"] > 0.2:
            frozen_diffs.append(c_fr)

res = {
    "a02_meta": a02["meta"],
    "a02_total": len(a02["states"]),
    "a02_page_ok": sum(1 for s in a02["states"] if s["pageOk"]),
    "a02_step_ok": sum(1 for s in a02["states"] if s["stepOk"]),
    "a02_img_changed": sum(1 for s in a02["states"] if s["imgChanged"] is True),
    "a02_broken_imgs": sum(len(s["brokenImgs"]) for s in a02["states"]),
    "a03_rev_total": len(a03["reverse"]),
    "a03_rev_page_ok": sum(1 for s in a03["reverse"] if s["pageOk"]),
    "a03_rev_step_ok": sum(1 for s in a03["reverse"] if s["stepOk"]),
    "a03_rev_text_match": sum(1 for s in a03["reverse"] if s["textExactMatch"]),
    "a03_rev_sha_exact": sum(1 for s in a03["reverse"] if s["imgShaMatchExact"]),
    "fwd_vs_rev_max_rmse": max(x["rmse"] for x in fwd_vs_rev),
    "fwd_vs_rev_outliers": rev_outliers,
    "fwd_vs_frozen_checked": len(fwd_vs_frozen),
    "fwd_vs_frozen_diffs_gt_threshold": frozen_diffs,
    "a03_toggle_all_ok": all(t["s0RestoredExact"] and t["s1RepeatableExact"] for t in a03["toggleResults"]),
    "a03_p40_focus": a03["p40FocusCheck"],
    "a03_p40_retreat_after_focus": a03["p40RetreatAfterFocus"],
    "a03_route_matrix": a03["routeMatrix"],
}

(SCRATCH / "a02_a03_img_diff.json").write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(res, ensure_ascii=False, indent=2))
