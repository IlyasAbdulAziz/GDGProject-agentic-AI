# ADR-0001: Frontend Architecture — Coffea Web Platform

- **Status**: Accepted
- **Date**: 2026-12-06
- **Deciders**: Ilyas Abdul Aziz & Antigravity AI (sesi `/grill-me`)

---

## Context

Berdasarkan `docs/PRD.md`, Coffea Web Platform dibangun dalam dua fase:
- **Phase 1**: Landing & Catalog Showcase 1-page penuh berisi 7 section (*Navbar*, *Hero Banner*, *Categories Filter Strip*, *Our Special Coffee & Dessert*, *Promo Banner*, *Our Happy Customers*, *Newsletter & Footer*) yang dislice dari Figma *Coffea* (`wApEkFJS99ZGq6Bg0NNmri`).
- **Phase 2**: Ekspansi halaman tambahan (*Our Story & Outlet Locations*, *Favorites / Saved Menu*, dan *Product Detail*) tanpa desain Figma, mengandalkan token visual dan keputusan arsitektur yang konsisten.

Starter repository frontend (`frontend/`) menggunakan **React 19**, **Vite 6**, **Tailwind CSS v4** (`@tailwindcss/vite`), dan sudah menyediakan service layer `frontend/src/services/coffeaApi.js` tanpa library state eksternal. Diperlukan kesepakatan arsitektur agar kode Phase 1 tetap ringkas, modular, bebas *hardcoded data*, dan siap diekspansi ke Phase 2.

---

## Decision

### 1. Struktur Folder Komponen (Modular per Peran)
Menggunakan pemisahan folder berbasis peran di bawah `frontend/src/`:
- `components/ui/` — Komponen primitif & *reusable* lintas halaman (mis. `ProductCard`, `Button`, `SectionHeader`, `StatusBanner`).
- `components/sections/` — 7 section utama Phase 1 (*Navbar*, *HeroSection*, *CategoriesSection*, *CatalogSection*, *PromoBanner*, *TestimonialsSection*, *NewsletterFooter*).
- `pages/` — Komposisi level halaman (mis. `HomePage.jsx` untuk Phase 1, serta `StoryOutletsPage`, `FavoritesPage`, `ProductDetailPage` untuk Phase 2).
- `hooks/` — Custom React hooks untuk orkestrasi data API & state lokal per domain.
- `services/` — Layer komunikasi REST API (`coffeaApi.js` yang sudah tersedia).

### 2. Pola Pemanggilan API & State
- Seluruh komunikasi ke backend (`GET /api/products`, `PATCH /api/products/:id/bookmark`, `GET /api/testimonials`, `POST /api/newsletter`) **wajib** melalui `frontend/src/services/coffeaApi.js` — dilarang memanggil `fetch()` langsung di dalam komponen UI.
- State dikelola dengan **React Hooks standar + custom hooks tipis** di `frontend/src/hooks/` (tanpa menambah library eksternal seperti Redux/Zustand/TanStack Query dan tanpa Context global yang tidak perlu).
- **Optimistic UI Update** diterapkan pada aksi toggle bookmark (*Heart* icon), dengan *rollback* ke state sebelumnya apabila request `PATCH /api/products/:id/bookmark` gagal.
- Setiap section yang memuat data API wajib menangani state `loading`, `error`, dan `empty` secara eksplisit.

### 3. Aturan Styling & Design Tokens
- Menggunakan **Tailwind CSS v4 `@theme`** di `frontend/src/index.css` sebagai *Single Source of Truth* yang diturunkan langsung dari `docs/DESIGN_TOKENS.md`.
- Komponen UI hanya boleh menggunakan utility class berbasis token `@theme` (warna, tipografi, radius, shadow). Dilarang melakukan *hardcode* warna hex atau *arbitrary value* (`bg-[#...]`, `text-[#...]`) di dalam komponen.

---

## Alternatives Considered

1. **Struktur Folder**:
   - *Feature-based (`src/features/<domain>/`)*: Ditolak karena terlalu berat untuk cakupan Phase 1 yang hanya 1 halaman dengan 7 section.
   - *Flat di `src/components/`*: Ditolak karena akan cepat berantakan saat komponen *reusable* bertambah dan halaman Phase 2 ditambahkan.
2. **Pola State & API**:
   - *React Context global (`CatalogContext`)*: Ditolak untuk saat ini karena state katalog & filter cukup dikelola di level halaman/section melalui custom hooks; dapat dipertimbangkan ulang jika Phase 2 membutuhkan sinkronisasi lintas rute yang kompleks.
   - *TanStack Query / SWR*: Ditolak untuk menjaga *bundle* tetap ringan dan sesuai starter dependency (`react` & `react-dom` saja) tanpa kurva setup tambahan.
3. **Styling & Tokens**:
   - *CSS Variables (`:root`) terpisah / CSS Modules (`*.module.css`)*: Ditolak karena Tailwind CSS v4 sudah terpasang di repo dan `@theme` langsung menghasilkan utility class semantik secara natif.

---

## Consequences

### Positif
- Transisi dari Phase 1 ke Phase 2 mulus karena `components/ui/` dan `coffeaApi.js` siap dipakai ulang di `pages/`.
- Tidak ada *dependency bloat* di `frontend/package.json`.
- Konsistensi visual antara Phase 1 (Figma) dan Phase 2 (tanpa Figma) terjaga melalui `@theme` di `frontend/src/index.css`.

### Trade-off
- Tanpa library caching seperti TanStack Query, *refetching* atau caching antar-halaman di Phase 2 nantinya perlu ditangani manual di custom hook jika dibutuhkan.
- Seluruh anggota tim/AI agent harus disiplin memperbarui `@theme` terlebih dahulu sebelum memakai token baru di komponen.

---

## Constraints for AI Agent

1. **Struktur Wajib**: Tempatkan komponen kecil *reusable* di `frontend/src/components/ui/`, section Phase 1 di `frontend/src/components/sections/`, halaman di `frontend/src/pages/`, dan custom hooks di `frontend/src/hooks/`.
2. **No Direct Fetch / No Hardcoded Data**: Dilarang memanggil `fetch()` langsung di komponen atau menaruh data produk/testimoni hardcoded; selalu gunakan `frontend/src/services/coffeaApi.js`.
3. **State Completeness**: Setiap komponen/section yang terhubung ke API wajib menampilkan UI yang jelas untuk state `loading`, `error`, dan `empty`, serta menjaga ukuran komponen tetap ringkas (< 150 baris).
4. **Token Compliance**: Dilarang menulis warna hex/arbitrary di JSX (`#...` atau `[#...]`); gunakan hanya token `@theme` di `frontend/src/index.css` yang bersumber dari `docs/DESIGN_TOKENS.md`.
5. **Scope Guardrail**: Jangan mengimplementasikan fitur *Out of Scope* dari `docs/PRD.md` (Payment, Checkout Cart, Delivery, Login) maupun membuka halaman/modal detail pada tombol **"See Detail"** di Phase 1.
