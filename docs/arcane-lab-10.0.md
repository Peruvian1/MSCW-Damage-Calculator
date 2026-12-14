# Arcane Vision 10.0 Beta — Recovery-first OCR

Consolidated 9.1–9.9 work into one release:
- 9.1: read an individual screenshot without waiting for the other two.
- 9.2: standard two-pass and deep four-pass recognition (original, threshold, light/dark text masks).
- 9.3: percentage/drag crop for uploaded screenshots.
- 9.4: guided numeric-region OCR with an explicit field and arithmetic check.
- 9.5: label normalization and multiple same-line stat labels.
- 9.6: diagnostic report (image contrast, nearly uniform/black image indicator, pass counts, raw text, engine confidence).
- 9.7: editable OCR text, independent parsing, retry preserves manually entered values.
- 9.8: optional manual-only import with required-field and human review gates, before/after preview and session undo (blocked if later edits exist).
- 9.9: responsive recovery workspace, cancel OCR, synthetic real-engine self-test and text-only diagnostic export.
- 10.0: integrated release, regression suite, cache version.

No new paid service, backend, Supabase schema or game automation. Tesseract remains local with its existing CDN/model dependency. OCR engine confidence is not field accuracy. Deep mode can take longer and conflicting reads are withheld. Original game screenshots at native resolution have not been validated; synthetic engine self-test is not an in-game accuracy benchmark. Diagnostic export includes OCR text, not image bytes; review before sharing. Manual-only import measures nothing automatically. Undo exists only for the last import in this browser session.
