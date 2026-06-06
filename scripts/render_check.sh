#!/usr/bin/env bash
# Render a PPTX to one PNG per slide for visual QA.
# Always do this before declaring a deck done — it catches title wrapping,
# text overflow, bad image crops, and mis-coloured cards that the build log won't show.
#
# Usage:  scripts/render_check.sh <deck.pptx> [out_dir] [dpi]
# Default out_dir: /tmp/decklight-preview   dpi: 95
# Prints the page PNG paths; open them to inspect each slide.

set -euo pipefail
PPTX="${1:?usage: render_check.sh <deck.pptx> [out_dir] [dpi]}"
OUT="${2:-/tmp/decklight-preview}"
DPI="${3:-95}"

SOFFICE="$(command -v soffice || true)"
[ -z "$SOFFICE" ] && [ -x /Applications/LibreOffice.app/Contents/MacOS/soffice ] && SOFFICE=/Applications/LibreOffice.app/Contents/MacOS/soffice
[ -z "$SOFFICE" ] && { echo "ERROR: LibreOffice (soffice) not found. Install: brew install --cask libreoffice"; exit 1; }
command -v pdftoppm >/dev/null || { echo "ERROR: pdftoppm not found. Install: brew install poppler"; exit 1; }

rm -rf "$OUT"; mkdir -p "$OUT"
"$SOFFICE" --headless --convert-to pdf --outdir "$OUT" "$PPTX" >/dev/null 2>&1
PDF="$OUT/$(basename "${PPTX%.*}").pdf"
[ -f "$PDF" ] || { echo "ERROR: PDF conversion failed"; exit 1; }
pdftoppm -png -r "$DPI" "$PDF" "$OUT/pg" >/dev/null 2>&1
echo "Rendered $(ls "$OUT"/pg-*.png | wc -l | tr -d ' ') pages to $OUT :"
ls "$OUT"/pg-*.png
