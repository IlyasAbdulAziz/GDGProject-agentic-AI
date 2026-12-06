---
name: anti-slop-review
description: >-
  Use this skill when the user asks to review, audit, or check generated frontend code
  for AI slop, PRD/ADR violations, DESIGN_TOKENS.md compliance, hardcoded data, or missing UI states before committing.
---

# Anti-Slop Code Review

## Checklist Audit
Periksa file yang baru dibuat/diubah di `frontend/src/` terhadap 6 poin berikut:
1. **Kepatuhan PRD (`docs/PRD.md`) & Scope**: Sesuai Phase 1/Phase 2 tanpa fitur Out of Scope (Payment, Cart, Delivery, Login).
2. **Kepatuhan ADR (`docs/adr/`)**: Tidak ada library baru tanpa izin, struktur folder sesuai keputusan ADR.
3. **Kepatuhan `docs/DESIGN_TOKENS.md`**: Warna, font, dan radius memakai token `@theme` di `src/index.css` (bukan hex acak).
4. **Anti-Hardcode & Anti-Lorem Ipsum**: Data diambil dari `coffeaApi.js`, tidak ada *Lorem ipsum* atau typo template (*INFOTNATION*, *ger 15%*).
5. **Responsif & Aksesibel**: Aman di mobile & desktop, tombol pakai `<button>`, gambar punya `alt`.
6. **Build Check**: Jalankan `npm run build` di folder `frontend/`.

## Output
Tampilkan laporan ringkas dalam tabel: **Status (`PASS` / `NEEDS FIX`)**, **Temuan (maks 5 poin)**, dan **Rekomendasi Perbaikan**.