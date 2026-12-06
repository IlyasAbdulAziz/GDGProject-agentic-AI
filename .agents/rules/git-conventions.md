---
trigger: model_decision
description: "Apply these Git conventions whenever creating branches, writing commit messages, staging changes, or preparing pull requests."
---

# Git Conventions

## 1. Branch Naming
Wajib gunakan format `<type>/<kebab-case-short-name>`:
- `feat/` untuk fitur baru (contoh: `feat/coffea-landing-page`)
- `fix/` untuk perbaikan bug (contoh: `fix/bookmark-toggle`)
- `docs/` untuk dokumentasi, ADR, & Design Tokens (contoh: `docs/design-tokens`)
- `chore/` untuk setup & konfigurasi (contoh: `chore/setup-git-rules`)

## 2. Commit Message (Conventional Commits)
Wajib mengikuti format `<type>(<scope>): <deskripsi singkat imperative>`:
- Contoh valid: `feat(ui): slice Coffea hero and navbar from Figma`
- Contoh tidak valid: `update code`, `fix bug`, `selesai`

## 3. Safety Guardrails
- Dilarang `git push --force` ke branch utama.
- Jangan pernah commit `.env` atau `node_modules/`.