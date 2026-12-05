# Architecture Decision Records (ADR)

Folder ini menyimpan catatan historis **keputusan teknis/arsitektur hasil diskusi** di project **Coffea Web Platform**.

## Bagaimana ADR Lahir di Hands-On Ini?
- **`docs/PRD.md`** mendefinisikan **WHAT** (visi produk, daftar halaman Phase 1 & Phase 2, dan out-of-scope).
- **ADR (`docs/adr/0001-*.md`)** mendefinisikan **WHY** (keputusan teknis hasil diskusi menggunakan **`/grill-me`** berdasarkan `docs/PRD.md`, lengkap dengan *Alternatives Considered* dan *Consequences*).
- **Rules (`.agents/rules/*.md`)** mendefinisikan **SOP operasional harian** agar AI Agent patuh pada PRD, ADR, dan konvensi Git.

## Parameter / Metadata Standar ADR
| Parameter | Nilai / Penjelasan |
| :--- | :--- |
| **Status** | `Proposed` \| `Accepted` \| `Deprecated` \| `Superseded by ADR-XXXX` |
| **Date** & **Deciders** | Tanggal keputusan disepakati & pihak yang memutuskan |
| **Context** | Masalah & batasan teknis yang dihadapi |
| **Decision** | Keputusan arsitektur konkret yang dipilih |
| **Alternatives Considered** | Opsi lain yang sempat dibahas & alasan ditolak |
| **Consequences** | Dampak positif dan *trade-off* yang diterima |
| **Constraints for AI Agent** | Aturan tegas turunan ADR yang wajib dipatuhi agent |
