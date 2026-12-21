import json
from pathlib import Path
from PIL import Image

SCRATCH = Path(r"<VERIFY_WORKDIR>")
PNG_DIR = SCRATCH / "a05_png_1920x1080"
OPT_DIR = SCRATCH / "a05_png_1920x1080_opt"
OPT_DIR.mkdir(parents=True, exist_ok=True)

manifest = json.loads((SCRATCH / "a05_png_manifest.json").read_text(encoding="utf-8"))
raw_total = 0
opt_total = 0
dims_set = set()

for st in manifest["states124"]:
    src = Path(st["pngPath"])
    dst = OPT_DIR / st["pngName"]
    raw_total += src.stat().st_size
    im = Image.open(src)
    dims_set.add(im.size)
    assert im.size == (1920, 1080), f"Unexpected PNG size for {st['pngName']}: {im.size}"
    # Lossless PNG re-compression (RGB, optimize=True, compress_level=9)
    im.convert("RGB").save(dst, format="PNG", optimize=True, compress_level=9)
    opt_total += dst.stat().st_size
    st["optPngPath"] = str(dst)
    st["pngSize"] = list(im.size)
    st["optBytes"] = dst.stat().st_size

manifest["rawTotalBytes"] = raw_total
manifest["optTotalBytes"] = opt_total
manifest["pngDims"] = [list(d) for d in dims_set]
(SCRATCH / "a05_png_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Verified 124 PNGs dims={dims_set}, raw={raw_total/1048576:.2f} MB -> lossless opt={opt_total/1048576:.2f} MB")
