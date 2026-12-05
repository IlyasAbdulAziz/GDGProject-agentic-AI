# Coffea Web Platform — Project Context

Project ini adalah implementasi **Coffea Web Platform** (Phase 1: Landing & Catalog Showcase Page dari Figma `wApEkFJS99ZGq6Bg0NNmri`, plus Phase 2 expansion pages) untuk **Study Jam AI Agentic Development — GDGoC STT Terpadu Nurul Fikri**.

- **PRD (Product Scope)**: `docs/PRD.md` — definisi produk utuh (Phase 1, Phase 2, dan Out of Scope).
- **ADR (Technical Decisions)**: `docs/adr/` — catatan keputusan teknis hasil diskusi `/grill-me`.
- **Design Tokens**: `docs/DESIGN_TOKENS.md` — diekstrak dari Figma via MCP sebagai Single Source of Truth visual.
- **Rules & Skills**: `.agents/rules/` (`anti-slop-guardrails.md`, `git-conventions.md`) dan `.agents/skills/`.
- **Frontend**: `frontend/` — React + Vite + Tailwind CSS v4 (port `5173`, proxy `/api` → `http://localhost:3001`).
- **Backend**: `backend/` — Mock REST API Express ringan (port `3001`).
