# Coffea Web Platform — Starter Project (Study Jam AI Agentic Development)

Starter repository untuk **Study Jam AI Agentic Development — GDGoC STT Terpadu Nurul Fikri** (5–6 Desember 2026).

Project ini mempraktikkan workflow **Anti-Slop Agentic Development** secara utuh di Google Antigravity:
1. Membaca definisi produk utuh di **`docs/PRD.md`** (Phase 1 Landing Page + Phase 2 Expansion Pages)
2. Memasang Modular **Rules** (`.agents/rules/`)
3. Menjalankan **`/grill-me`** berdasarkan `docs/PRD.md` → melahirkan **ADR (`docs/adr/0001-frontend-architecture.md`)**
4. Membuat Custom **Skill** (`.agents/skills/anti-slop-review/SKILL.md`)
5. Mengekstrak **`docs/DESIGN_TOKENS.md`** via **Figma MCP** → Slicing Phase 1 (*Coffea* 1-page) + Integrasi Mock REST API
6. **Bonus Challenge**: Bangun salah satu halaman **Phase 2 dari `docs/PRD.md`** **tanpa Figma MCP**, cukup bermodalkan `docs/PRD.md` + `docs/adr/` + `docs/DESIGN_TOKENS.md`!

## Struktur Folder

```text
coffee-shop-discovery/
├── .agents/
│   ├── rules/                        # Tempat membuat Modular Rules saat Hands-On!
│   └── skills/                       # Tempat membuat Skill pribadi (anti-slop-review)
├── backend/                          # Mock REST API lokal (Express, port 3001)
│   ├── data/
│   │   ├── products.json             # 8 produk (4 Coffee + 4 Dessert)
│   │   └── testimonials.json         # 3 testimoni pelanggan
│   ├── package.json
│   └── server.js
├── docs/
│   ├── PRD.md                        # Product Requirements Document (Phase 1, Phase 2, Out of Scope)
│   └── adr/                          # Diisi hasil diskusi /grill-me saat Hands-On!
│       └── README.md
├── frontend/                         # React + Vite + Tailwind CSS v4 (port 5173)
│   ├── src/
│   │   ├── services/coffeaApi.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── GEMINI.md                         # Ringkasan konteks project
```

## Cara Setup & Menjalankan (Pre-Flight Sesi 1)
```bash
# 1. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 2. Terminal 1 — Backend (http://localhost:3001)
cd backend && npm run dev

# 3. Terminal 2 — Frontend (http://localhost:5173)
cd frontend && npm run dev
```
