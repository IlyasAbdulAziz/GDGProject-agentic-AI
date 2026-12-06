---
trigger: always_on
description: "Core anti-slop guardrails, PRD/ADR enforcement, and DESIGN_TOKENS.md compliance for Coffea."
---

# Anti-Slop Guardrails

## 1. PRD, ADR, & Design Tokens
- Baca `docs/PRD.md` untuk memahami cakupan produk (Phase 1 vs Phase 2 vs Out of Scope). Jangan pernah membangun fitur yang masuk daftar **Out of Scope** (Payment, Checkout Cart, Delivery, Login).
- Sebelum membuat komponen baru, mengubah struktur folder, atau menambah library, **WAJIB** baca seluruh file di `docs/adr/` dan patuhi seluruh batasannya.
- Setelah `docs/DESIGN_TOKENS.md` tersedia, **WAJIB** gunakan token warna, tipografi, radius, dan shadow dari dokumen tersebut (`@theme` di `frontend/src/index.css`) untuk seluruh halaman Phase 1 maupun Phase 2.

## 2. Anti-Slop Discipline
- **No Hardcoded Data / Lorem Ipsum**: Selalu gunakan `frontend/src/services/coffeaApi.js` untuk katalog produk, bookmark (Heart), testimoni, dan newsletter.
- **Clean & Modular**: Jaga komponen tetap ringkas (< 150 baris), tanpa unused imports/variables, dan tangani state `loading`, `error`, serta `empty`.

## 3. Efisiensi Token (Free Account)
- Saat menjelaskan perubahan ke user, berikan ringkasan singkat berbasis bullet (file yang diubah & alasan), bukan mencetak ulang seluruh isi file di chat.