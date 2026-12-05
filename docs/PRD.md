# Product Requirements Document (PRD) — Coffea Web Platform

- **Product**: Coffea — Specialty Coffee & Dessert Digital Experience
- **Version**: 1.0
- **Owner**: GDGoC STT-NF Innovation Lab
- **Design Reference (Phase 1)**: Figma *Coffea* (`wApEkFJS99ZGq6Bg0NNmri`)

---

## 1. Product Vision & Target Users
**Coffea** adalah platform web resmi untuk brand coffee shop modern yang membantu pelanggan (mahasiswa, pekerja kreatif, dan pecinta kopi) mengeksplorasi katalog kopi & dessert, menyimpan menu favorit, mencari lokasi outlet, serta berlangganan promo newsletter.

## 2. Product Pages & Phased Scope

### Phase 1 — Landing & Catalog Showcase Page *(Fokus Implementasi Utama · Sudah Ada Desain Figma)*
Halaman utama 1-page penuh yang terdiri dari 7 section sesuai desain Figma *Coffea*:
1. **Navbar**: Brand logo *Coffea*, menu navigasi, dan akses pencarian.
2. **Hero Banner**: Headline utama, subheadline natural (bukan *Lorem ipsum*), dan tombol CTA eksplorasi menu.
3. **Categories Filter Strip**: 4 kategori (`Hot Coffee`, `Cold Coffee`, `Cup Coffee`, `Dessert`) untuk mem-filter katalog produk secara interaktif.
4. **Our Special Coffee & Our Special Dessert**: Grid kartu produk yang diambil dari REST API (`GET /api/products`), dilengkapi harga, ikon **Heart** (toggle favorit ke `PATCH /api/products/:id/bookmark`), dan tombol **"See Detail"** *(pada Phase 1 belum membuka halaman/modal detail)*.
5. **Promo Banner**: Ajakan eksplorasi biji kopi terbaik (*Check Out Our Best Coffee Beans*).
6. **Our Happy Customers (Testimonials)**: Menampilkan testimoni pelanggan asli dari `GET /api/testimonials`.
7. **Newsletter & Footer**: Form subscribe kode diskon 15% (`POST /api/newsletter`) dan footer informasi brand *(perbaiki seluruh typo template Figma seperti `INFOTNATION` → `INFORMATION`, `ger 15%` → `get 15%`, `Out story` → `Our story`)*.

### Phase 2 — Expansion Pages *(Roadmap / Bahan Bonus Challenge Tanpa Figma)*
Halaman-halaman berikut merupakan bagian dari produk *Coffea* yang belum memiliki desain Figma dan akan dibangun menggunakan `docs/DESIGN_TOKENS.md` + `docs/adr/`:
- **Our Story & Outlet Locations Page**: Cerita brand *Coffea*, jam operasional, dan daftar lokasi outlet.
- **Favorites / Saved Menu Page**: Menampilkan daftar produk yang sudah ditandai dengan ikon Heart (`GET /api/products?bookmarked=true`).
- **Product Detail Page**: Halaman detail rasa/notes, komposisi, dan rekomendasi pairing (tujuan tombol **"See Detail"**).

### Out of Scope (Rilis v1.0)
- Online Payment Gateway & Checkout Cart
- Food Delivery & Live Order Tracking
- User Authentication / Login & Member Points

---

## 3. Non-Functional Requirements
- **Visual Consistency**: Seluruh halaman Phase 1 dan Phase 2 wajib mengikuti satu sumber token visual terpusat (`docs/DESIGN_TOKENS.md`).
- **Responsive**: Tampilan rapi di layar desktop maupun mobile.
- **Data Integrity**: Dilarang menampilkan data dummy hardcoded atau *Lorem ipsum* pada komponen produksi; gunakan REST API lokal di `backend/`.
