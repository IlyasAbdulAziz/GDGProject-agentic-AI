# Design Tokens — Coffea Web Platform

Diekstrak langsung melalui Figma MCP (`get_design_context`) dari file **Coffea — Free Responsive Coffee Shop Website Template (Community)** (`fileKey: wApEkFJS99ZGq6Bg0NNmri`) mencakup seluruh section Phase 1:
- **Navbar** (`nodeId: 0:36`)
- **Hero** (`nodeId: 0:5`)
- **Categories Strip** (`nodeId: 0:13`, `0:14`)
- **Product Card & Section Headings** (`nodeId: 0:31`, `0:52`)
- **Promo Banner** (`nodeId: 0:178`, `0:179`)
- **Testimonials** (`nodeId: 0:190`, `0:193`)
- **Newsletter & Footer** (`nodeId: 0:239`, `0:255`, `0:258`)

> **Catatan Figma Variables**: Pemanggilan `get_variable_defs` pada root frame (`0:3`) tidak mengembalikan Figma Variables terstruktur (`{}`), sehingga seluruh token di bawah ini diekstrak dari properti visual aktual masing-masing node.

---

## 1. Color Palette Tokens

| Token (`@theme`) | Nilai | Penggunaan di Figma |
|---|---|---|
| `--color-espresso-dark` | `#30261c` | Teks CTA Hero *"Order Now"* (`0:12`), judul produk (`0:59`), background tombol CTA Promo (`0:181`), teks Testimonials (`0:190`–`0:206`), teks & tombol Newsletter (`0:243`, `0:251`), background Footer (`0:255`) |
| `--color-ink-black` | `#000000` | Judul Promo Banner *"Check Out Our Best Coffee Beans"* (`0:180`) |
| `--color-coffee-muted` | `#544a3e` | Label kategori pada Categories Strip (`0:18`, `0:22`, `0:26`, `0:30`) |
| `--color-espresso-muted` | `rgba(48, 38, 28, 0.7)` | Subjudul peran pelanggan pada kartu Testimonial (`0:199`) |
| `--color-espresso-border` | `rgba(48, 38, 28, 0.1)` | Border `2px solid` pada kartu Testimonial (`0:194`) |
| `--color-roast-deep` | `#2a0000` | Deskripsi produk (`0:60`), harga *"Rs. 200"* (`0:62`), background tombol *"See Detail"* (`0:63`) |
| `--color-cream-strip` | `#e2d9c8` | Background Categories Strip (`0:13`), Promo Banner (`0:178`), dan Newsletter (`0:240`) |
| `--color-cream-border` | `#e2d9c8` | Border `1.5px solid` pada Product Card (`0:52`) |
| `--color-cream-card` | `rgba(226, 217, 200, 0.4)` | Background kartu Testimonial (`0:194`) |
| `--color-cream-surface` | `rgba(226, 217, 200, 0.2)` | Background translucent pada Product Card (`0:52`) |
| `--color-surface-ivory` | `#f1f0ee` | Teks tombol CTA Promo (`0:182`), background input email & teks tombol *"Subscribe"* Newsletter (`0:246`, `0:252`) |
| `--color-surface-placeholder` | `#d9d9d9` | Background placeholder gambar pada Product Card (`0:54`) |
| `--color-surface-white` | `#ffffff` | Brand logo *"Coffea"* (`0:37`), menu Navbar (`0:38`), tombol Search (`0:46`), teks Hero (`0:8`–`0:10`), tombol *"Order Now"* (`0:11`), teks *"See Detail"* (`0:64`), teks & ikon Footer (`0:256`–`0:295`) |

---

## 2. Typography Tokens

### Font Families
| Token (`@theme`) | Stack | Penggunaan di Figma |
|---|---|---|
| `--font-display` | `"Playfair Display", Georgia, serif` | Logo brand (`0:37`, `0:257`), Hero headline (`0:9`), section headings (`0:31`, `0:191`), Promo headline (`0:180`), heading kolom Footer (`0:259`) |
| `--font-accent` | `"Reggae One", Georgia, serif` | Eyebrow section Testimonials *"Come and Join"* (`0:192`) |
| `--font-sans` | `"Outfit", system-ui, sans-serif` | Hero eyebrow (`0:8`), Hero subtitle (`0:10`), CTA Hero & Promo (`0:12`, `0:182`), judul & deskripsi produk (`0:59`, `0:60`) |
| `--font-ui` | `"Poppins", system-ui, sans-serif` | Link navigasi Navbar (`0:39`–`0:44`), harga & CTA produk (`0:62`, `0:64`), kartu Testimonial (`0:198`–`0:206`), Newsletter (`0:243`–`0:252`), link Footer (`0:261`–`0:281`) |

### Type Scale, Weight, Line-Height & Tracking
| Role | Font Family | Size | Weight | Line Height | Letter Spacing / Case | Node |
|---|---|---|---|---|---|---|
| Hero Headline | `Playfair Display` | `72px` (`4.5rem`) | `700` (Bold) | `82px` (`5.125rem`) | Normal | `0:9` |
| Promo Headline | `Playfair Display` | `40px` (`2.5rem`) | `600` (SemiBold) | `50px` (`3.125rem`) | Normal | `0:180` |
| Product Card Title | `Outfit` | `38px` (`2.375rem`) | `600` (SemiBold) | `normal` | Normal | `0:59` |
| Section Heading / Newsletter Title | `Playfair Display` / `Poppins` | `32px` (`2rem`) | `600` (SemiBold) | `normal` | `1.28px` (`0.04em`), `uppercase` (`0:31`, `0:191`) | `0:31`, `0:191`, `0:243` |
| Testimonial Eyebrow | `Reggae One` | `32px` (`2rem`) | `400` (Regular) | `normal` | Normal | `0:192` |
| Navbar Brand Logo | `Playfair Display` | `32px` (`2rem`) | `700` (Bold) | `normal` | `lowercase` | `0:37` |
| Footer Column Heading | `Playfair Display` | `24px` (`1.5rem`) | `500` (Medium) | `normal` | `uppercase` | `0:259` |
| Hero Eyebrow | `Outfit` | `20px` (`1.25rem`) | `500` (Medium) | `normal` | `4px` (`0.2em`), `uppercase` | `0:8` |
| Product Card Description | `Outfit` | `20px` (`1.25rem`) | `400` (Regular) | `28px` (`1.75rem`) | Normal | `0:60` |
| Product Card Price | `Poppins` | `20px` (`1.25rem`) | `600` (SemiBold) | `30px` (`1.875rem`) | Normal | `0:62` |
| Hero Subtitle / Navbar / Footer Links | `Outfit` / `Poppins` | `18px` (`1.125rem`) | `400`–`600` | `26px` (`1.625rem`) | `uppercase` (Navbar) | `0:10`, `0:39`, `0:261` |
| Promo & Newsletter Body / CTA | `Outfit` / `Poppins` | `16px` (`1rem`) | `500`–`600` | `normal` | Normal | `0:182`, `0:244`, `0:252` |
| Product Card CTA & Role | `Poppins` | `14px` (`0.875rem`) | `500`–`600` | `normal` | Normal | `0:64`, `0:199` |
| Testimonial Quote | `Poppins` | `12px` (`0.75rem`) | `500` (Medium) | `20px` (`1.25rem`) | Normal | `0:206` |

---

## 3. Shape & Elevation Tokens

### Border Radius
| Token (`@theme`) | Nilai | Penggunaan di Figma |
|---|---|---|
| `--radius-pill` | `100px` | Tombol Search (`0:46`), CTA Hero (`0:11`), CTA Promo (`0:181`), input & tombol Newsletter (`0:246`, `0:251`) |
| `--radius-card` | `18px` | Kontainer Product Card (`0:52`) & Testimonial Card (`0:194`) |
| `--radius-media` | `12px` | Frame gambar di dalam Product Card (`0:54`) |
| `--radius-button` | `8px` | Tombol *"See Detail"* di Product Card (`0:63`) |

### Border & Elevation (Shadow)
- **Product Card Border**: `1.5px solid #e2d9c8` (`--color-cream-border`).
- **Testimonial Card Border**: `2px solid rgba(48, 38, 28, 0.1)` (`--color-espresso-border`).
- **Elevation / Shadow**: Desain Figma **tidak menggunakan `box-shadow`** pada seluruh section. Hirarki visual dibentuk melalui kontras permukaan (`#e2d9c8`, `#30261c`, `rgba(226, 217, 200, 0.2)`, `rgba(226, 217, 200, 0.4)`) dan border tipis (`--shadow-card: none`).

---

## 4. Blok `@theme` Tailwind CSS v4

Blok berikut diterapkan ke [frontend/src/index.css](file:///c:/Users/ilyas/Downloads/gdg-agentic-dev-project/frontend/src/index.css):

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-espresso-dark: #30261c;
  --color-ink-black: #000000;
  --color-coffee-muted: #544a3e;
  --color-espresso-muted: rgba(48, 38, 28, 0.7);
  --color-espresso-border: rgba(48, 38, 28, 0.1);
  --color-roast-deep: #2a0000;
  --color-cream-strip: #e2d9c8;
  --color-cream-border: #e2d9c8;
  --color-cream-card: rgba(226, 217, 200, 0.4);
  --color-cream-surface: rgba(226, 217, 200, 0.2);
  --color-surface-ivory: #f1f0ee;
  --color-surface-placeholder: #d9d9d9;
  --color-surface-white: #ffffff;

  /* Typography */
  --font-display: "Playfair Display", Georgia, serif;
  --font-accent: "Reggae One", Georgia, serif;
  --font-sans: "Outfit", system-ui, sans-serif;
  --font-ui: "Poppins", system-ui, sans-serif;

  --text-hero: 4.5rem;
  --text-hero--line-height: 5.125rem;
  --text-promo-title: 2.5rem;
  --text-promo-title--line-height: 3.125rem;
  --text-card-title: 2.375rem;
  --text-section-title: 2rem;
  --text-brand: 2rem;
  --text-footer-heading: 1.5rem;
  --text-eyebrow: 1.25rem;
  --text-body-lg: 1.25rem;
  --text-body-lg--line-height: 1.75rem;
  --text-price: 1.25rem;
  --text-price--line-height: 1.875rem;
  --text-body: 1.125rem;
  --text-body--line-height: 1.625rem;
  --text-ui-base: 1rem;
  --text-cta-sm: 0.875rem;
  --text-quote: 0.75rem;
  --text-quote--line-height: 1.25rem;

  --tracking-eyebrow: 0.2em;
  --tracking-section: 0.04em;

  /* Shape & Elevation */
  --radius-pill: 100px;
  --radius-card: 18px;
  --radius-media: 12px;
  --radius-button: 8px;

  --shadow-card: none;
}
```
