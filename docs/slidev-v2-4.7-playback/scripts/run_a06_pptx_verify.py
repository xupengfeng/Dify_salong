import json
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image
import io

SCRATCH = Path(r"<VERIFY_WORKDIR>")
STRUCT = json.loads((SCRATCH / "a01_structure.json").read_text(encoding="utf-8"))
PPTX_124 = Path(r"<REPO>/materials\Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx")
PPTX_40 = Path(r"<REPO>/materials\Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx")

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "rel": "http://schemas.openxmlformats.org/package/2006/relationships",
}

def norm_text(s):
    return re.sub(r"\s+", "", s or "")

def inspect_pptx(pptx_path: Path, expected_count: int, mode: str):
    with zipfile.ZipFile(pptx_path, "r") as z:
        names = set(z.namelist())
        bad_crc = z.testzip()
        assert bad_crc is None, f"Corrupt ZIP entry: {bad_crc}"

        # Presentation size & slide ordering
        pres_xml = ET.fromstring(z.read("ppt/presentation.xml"))
        sld_sz = pres_xml.find("p:sldSz", NS)
        cx = int(sld_sz.attrib["cx"])
        cy = int(sld_sz.attrib["cy"])
        aspect = round(cx / cy, 4)

        pres_rels = ET.fromstring(z.read("ppt/_rels/presentation.xml.rels"))
        rid_to_target = {r.attrib["Id"]: r.attrib["Target"] for r in pres_rels.findall("rel:Relationship", NS)}

        sld_ids = pres_xml.findall(".//p:sldIdLst/p:sldId", NS)
        ordered_slides = []
        for sld in sld_ids:
            rid = sld.attrib[f"{{{NS['r']}}}id"]
            ordered_slides.append("ppt/" + rid_to_target[rid].lstrip("/"))

        assert len(ordered_slides) == expected_count, f"Slide count mismatch: {len(ordered_slides)} != {expected_count}"

        slide_reports = []
        all_dims = set()
        missing_images = []
        missing_notes = []
        p40_hyperlinks = []

        for idx, sld_path in enumerate(ordered_slides, start=1):
            rels_path = sld_path.replace("ppt/slides/", "ppt/slides/_rels/") + ".rels"
            assert rels_path in names, f"Missing rels: {rels_path}"
            rels = ET.fromstring(z.read(rels_path))

            img_targets = []
            note_targets = []
            ext_links = []
            for r in rels.findall("rel:Relationship", NS):
                rtype = r.attrib["Type"]
                tgt = r.attrib["Target"]
                if rtype.endswith("/image"):
                    img_targets.append(tgt)
                elif rtype.endswith("/notesSlide"):
                    note_targets.append(tgt)
                elif rtype.endswith("/hyperlink"):
                    ext_links.append({"target": tgt, "mode": r.attrib.get("TargetMode")})

            if not img_targets:
                missing_images.append(idx)
            else:
                img_zip_path = "ppt/" + img_targets[0].replace("../", "")
                assert img_zip_path in names, f"Missing embedded image {img_zip_path}"
                im = Image.open(io.BytesIO(z.read(img_zip_path)))
                all_dims.add(im.size)

            note_text = ""
            if not note_targets:
                missing_notes.append(idx)
            else:
                note_zip_path = "ppt/" + note_targets[0].replace("../", "")
                assert note_zip_path in names, f"Missing notesSlide {note_zip_path}"
                n_xml = ET.fromstring(z.read(note_zip_path))
                # Extract text from notes body shape (not slide number placeholder)
                tx_parts = []
                for sp in n_xml.findall(".//p:sp", NS):
                    ph = sp.find(".//p:nvPr/p:ph", NS)
                    if ph is not None and ph.attrib.get("type") == "sldNum":
                        continue
                    for p in sp.findall(".//a:p", NS):
                        runs = "".join(t.text or "" for t in p.findall(".//a:t", NS))
                        if runs:
                            tx_parts.append(runs)
                note_text = "\n".join(tx_parts).strip()

            if idx == expected_count:  # P40 is always last slide
                p40_hyperlinks = ext_links

            slide_reports.append({
                "physicalSlide": idx,
                "slideXml": sld_path,
                "imagesCount": len(img_targets),
                "hasNotes": bool(note_text),
                "noteChars": len(note_text),
                "noteText": note_text,
                "hyperlinksCount": len(ext_links),
            })

        # Verify 100% lossless speaker notes content against slides.md!
        note_mismatches = []
        if mode == "40":
            for s_idx, s in enumerate(STRUCT["slides"]):
                actual_norm = norm_text(slide_reports[s_idx]["noteText"])
                for seg_i, seg in enumerate(s["note_segments"]):
                    exp_norm = norm_text(seg)
                    if exp_norm and exp_norm not in actual_norm:
                        note_mismatches.append({"page": s["page"], "segment": seg_i, "missing_snippet": seg[:60]})
        else:
            cursor = 0
            for s in STRUCT["slides"]:
                page_notes_concat = ""
                for step in range(s["clicks"] + 1):
                    sr = slide_reports[cursor]
                    actual_norm = norm_text(sr["noteText"])
                    exp_norm = norm_text(s["note_segments"][step])
                    if exp_norm and exp_norm not in actual_norm:
                        note_mismatches.append({"physicalSlide": cursor + 1, "page": s["page"], "step": step, "missing_snippet": s["note_segments"][step][:60]})
                    page_notes_concat += actual_norm
                    cursor += 1

        # Spot-check key pages requested by Section 5.2: P01/P11/P21/P29/P31/P32/P33/P37/P40
        key_pages = ["P01", "P11", "P21", "P29", "P31", "P32", "P33", "P37", "P40"]
        spot_checks = []
        if mode == "40":
            for kp in key_pages:
                p_num = int(kp[1:])
                sr = slide_reports[p_num - 1]
                spot_checks.append({"page": kp, "physicalSlide": p_num, "notePreview": sr["noteText"].replace("\n", " ")[:140]})
        else:
            mapping124 = json.loads((SCRATCH / "a05_pptx_124_mapping.json").read_text(encoding="utf-8"))
            for m in mapping124:
                if m["logicalPage"] in key_pages:
                    sr = slide_reports[m["physicalSlide"] - 1]
                    spot_checks.append({
                        "page": m["logicalPage"],
                        "step": m["step"],
                        "physicalSlide": m["physicalSlide"],
                        "notePreview": sr["noteText"].replace("\n", " ")[:140],
                    })

        return {
            "file": pptx_path.name,
            "zipCrcOk": True,
            "cxEmu": cx,
            "cyEmu": cy,
            "aspectRatio": aspect,
            "is16x9": abs(aspect - 16 / 9) < 0.002,
            "slideCount": len(ordered_slides),
            "embeddedPngDimensions": [list(d) for d in all_dims],
            "missingImages": missing_images,
            "missingNotes": missing_notes,
            "noteMismatches": note_mismatches,
            "p40HyperlinksCount": len(p40_hyperlinks),
            "p40Has193c70bAnchors": sum(1 for h in p40_hyperlinks if "193c70ba05cc292dd30f0c0c265aaf5dc717d5d7" in h["target"]),
            "p40HasOfficialLinks": sum(1 for h in p40_hyperlinks if "langgenius/dify" in h["target"] or "docs.dify.ai" in h["target"]),
            "spotChecks": spot_checks,
        }

out = {
    "pptx124": inspect_pptx(PPTX_124, 124, "124"),
    "pptx40": inspect_pptx(PPTX_40, 40, "40"),
}
(SCRATCH / "a06_pptx_ooxml_audit.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({
    k: {kk: vv for kk, vv in v.items() if kk != "spotChecks"}
    for k, v in out.items()
}, ensure_ascii=False, indent=2))
