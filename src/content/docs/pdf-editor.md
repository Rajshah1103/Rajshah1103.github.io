---
title: "pdf-editor"
description: "A small CLI for finding and replacing text in PDFs, and inserting text below an anchor."
---

A PDF is a page-description format, not a document format. Text is drawn as individually positioned glyphs, so neither a string swap nor a paragraph insert is possible the way it is in a word processor. This tool works around that and is honest about where it cannot.

## Install

```bash
pip install -e ".[dev]"

pdf-editor replace input.pdf output.pdf --find "old text" --replace "new text"
pdf-editor insert input.pdf output.pdf --find "Section Heading" --text "New note"
```

| | |
|---|---|
| Stack | Python, PyMuPDF, pytest, TypeScript, pdf.js and pdf-lib (browser spike) |
| Status | Working CLI, not published yet |
| Links | Source not published yet |

## How replace works

**1. Search.** Finds the target string in the page's text layer and gets its bounding box.

**2. Redact.** Erases that box, removing the underlying glyphs.

**3. Insert.** Draws the new text back into roughly the same box, matching the original font family, weight, size and colour as closely as a standard base-14 font allows.

## Aiming at the right match

A short string can match more than you want. Preview first, then target specific matches.

```
pdf-editor replace input.pdf --find "1" --dry-run
#   #1 page 1: "Item [1]: apples"
#   #2 page 1: "Item [1]: oranges"
#   #3 page 1: "Room [1]01, Section 1"
pdf-editor replace input.pdf output.pdf --find "1" --replace "9" --only 2
```

## Known limitations

**No reflow.** Replacement text much longer or shorter than the original may overflow or leave a gap. Inserted text does not push other content down, so it can overlap what is below the anchor. The tool detects that and warns.

**Font matching is approximate.** Embedded and subset fonts cannot be reused for new text, so the closest standard font is substituted.

**Multi-run matches are flagged.** A match spanning several text runs, for example different fonts mid-string, is attempted with a warning.

**No OCR.** Scanned or image-only PDFs have no text layer to search. It works well for born-digital PDFs such as invoices, reports and contracts, and is not a universal PDF editor.

## In the browser

A separate TypeScript rebuild of the same find, replace and insert engine runs entirely in a browser tab on pdf.js and pdf-lib, so a PDF never leaves the page. It is a spike: redaction there is not yet secure.

## Licence note

The Python tool is built on PyMuPDF, which is AGPL-3.0 licensed or available under a commercial licence. That is fine for personal use, but check it before distributing closed-source.
