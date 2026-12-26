import json
import os
import zipfile

SRC_ZIP = "stotras.zip"
DST_ZIP = "stotras_clean.zip"


def is_bm_entry(entry: dict) -> bool:
    file_path = entry.get("file", "")
    entry_id = entry.get("id", "")
    basename = os.path.basename(file_path)
    return basename.startswith("bm-") or entry_id.startswith("bm-")


with zipfile.ZipFile(SRC_ZIP, "r") as zin:
    names = zin.namelist()
    index_name = next((n for n in names if n.endswith("index.json")), None)
    if not index_name:
        raise FileNotFoundError("index.json not found inside zip")

    prefix = index_name[: -len("index.json")]
    index_data = json.loads(zin.read(index_name).decode("utf-8"))

    original_stotras = index_data.get("stotras", [])
    kept_stotras = [s for s in original_stotras if not is_bm_entry(s)]
    removed_files = {
        (prefix + s["file"]).lstrip("/")
        for s in original_stotras
        if is_bm_entry(s) and s.get("file")
    }

    active_deities = {s.get("deity") for s in kept_stotras if s.get("deity")}
    index_data["stotras"] = kept_stotras
    index_data["deities"] = [
        d for d in index_data.get("deities", []) if d.get("id") in active_deities
    ]

    kept_zip_files = set()
    with zipfile.ZipFile(DST_ZIP, "w", compression=zipfile.ZIP_DEFLATED) as zout:
        for name in names:
            if name.endswith("/"):
                continue
            norm = name.lstrip("/")
            if name == index_name:
                payload = json.dumps(index_data, ensure_ascii=False, indent=2).encode("utf-8")
                zout.writestr(name, payload)
                continue
            if os.path.basename(norm).startswith("bm-") or norm in removed_files:
                continue
            zout.writestr(name, zin.read(name))
            kept_zip_files.add(norm)

    missing = [
        s["file"]
        for s in kept_stotras
        if (prefix + s["file"]).lstrip("/") not in kept_zip_files
    ]
    print(f"Kept stotras: {len(kept_stotras)} / {len(original_stotras)}")
    print(f"Kept deities: {len(index_data['deities'])}")
    print(f"Missing referenced files: {missing}")