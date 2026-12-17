#!/usr/bin/env python3
"""Render real Baran Kish PDF documents in assets/ into WebP page images for the CDE preview panel.

Output: public/previews/<doc-id>/page-01.webp, page-02.webp, ...
Run from anywhere:  python3 scripts/generate-pdf-previews.py
Requires: PyMuPDF (fitz) and Pillow (both already available in the lab environment).
"""
from __future__ import annotations

import os
import shutil
import sys

import pymupdf
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
OUT_ROOT = os.path.join(ROOT, "public", "previews")

TARGET_WIDTH = 1300  # px; A4 page → readable at panel width, still light enough for local preview
WEBP_QUALITY = 80

# doc-id -> PDF relative to assets/ (must match `previewPageCount` in src/data/kishDocuments.ts)
PDFS = {
    "doc-corr-exp-cons-012": "نامه‌ نگاری‌ها/EXPORT/CONSULTANT/XON-1006-BRK-ARC-LETTER-012-1405.08.25.pdf",
    "doc-corr-exp-cons-013": "نامه‌ نگاری‌ها/EXPORT/CONSULTANT/XON-1006-BRK-ARC-LETTER-013-1405.09.17.pdf",
    "doc-corr-exp-cons-014": "نامه‌ نگاری‌ها/EXPORT/CONSULTANT/XON-1006-BRK-ARC-LETTER-014-1405.09.22.pdf",
    "doc-corr-exp-emp-14": "نامه‌ نگاری‌ها/EXPORT/EMPLOYER/XON-1006-BRK-DOC-LETTER-14-1405.08.16.pdf",
    "doc-corr-exp-emp-15": "نامه‌ نگاری‌ها/EXPORT/EMPLOYER/XON-1006-BRK-DOC-LETTER-15-1405.08.17.pdf",
    "doc-corr-exp-emp-16": "نامه‌ نگاری‌ها/EXPORT/EMPLOYER/XON-1006-BRK-DOC-LETTER-16-1405.08.25.pdf",
    "doc-corr-imp-cons-cnc": "نامه‌ نگاری‌ها/IMPORT/CONSULTANT/پیشنهاد طرح CNC جداره کارگاهی پروژه کیش 1.pdf",
    "doc-corr-imp-emp-fire-coating": "نامه‌ نگاری‌ها/IMPORT/EMPLOYER/02 ضوابط اجرایی_پوشش مقاوم حریق.pdf",
    "doc-corr-imp-emp-fire-doors": "نامه‌ نگاری‌ها/IMPORT/EMPLOYER/ضوابط اجرایی درهای مقاوم در برابر حریق .pdf",
    "doc-pmo-mm-07422": "صورت جلسات اخیر/07422.pdf",
    "doc-pmo-mm-07426": "صورت جلسات اخیر/07426.pdf",
    "doc-pmo-mm-07442": "صورت جلسات اخیر/07442.pdf",
    "doc-pmo-schedule-pdf": "بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750 - A3.pdf",
    "doc-pmo-milestones": "مایلستون‌های پروژه/مایلستون‌های پروژه باران کیش یک.pdf",
}


def render_doc(doc_id: str, rel_pdf: str) -> tuple[int, int]:
    src = os.path.join(ASSETS, rel_pdf)
    if not os.path.exists(src):
        raise FileNotFoundError(f"Missing source PDF for {doc_id}: {src}")
    out_dir = os.path.join(OUT_ROOT, doc_id)
    if os.path.isdir(out_dir):
        shutil.rmtree(out_dir)
    os.makedirs(out_dir, exist_ok=True)
    doc = pymupdf.open(src)
    total = 0
    for index, page in enumerate(doc):
        scale = TARGET_WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        dest = os.path.join(out_dir, f"page-{index + 1:02d}.webp")
        img.save(dest, "WEBP", quality=WEBP_QUALITY, method=6)
        total += os.path.getsize(dest)
    return len(doc), total


def main() -> int:
    os.makedirs(OUT_ROOT, exist_ok=True)
    grand_total = 0
    grand_pages = 0
    for doc_id, rel_pdf in PDFS.items():
        pages, size = render_doc(doc_id, rel_pdf)
        grand_pages += pages
        grand_total += size
        print(f"{doc_id}: {pages} page(s), {size / 1024:.0f} KB")
    print(f"TOTAL: {len(PDFS)} documents, {grand_pages} pages, {grand_total / (1024 * 1024):.1f} MB -> {OUT_ROOT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
