# DESIGN.md

- Project: YUZORA AI
- Brand: YUZORA ALIEN
- Tagline: Beyond Art. Beyond Imagination.
- Style: Dark editorial / cosmic-teal (bersih, bukan template neon/glow generik)
- Energy: 80% (jelas, fokus, percaya diri)
- Rhythm: 45% (terukur, napas antar section jelas)
- Motion: 20% (halus, fungsional, non-distraktif)

## Palette (sumber: `src/styles/global.css`)
- Primary / accent: `#35C9BD` (turquoise)
- Secondary accent: `#75CFF0` (light blue/cyan)
- Soft accent: `#7DDDD4`
- Background: `#1B2D38` (navy)
- Surface/card: `#15232D` / elevated `#1C3140` / hover `#19303C`
- Border: `#26404F` / light `#345568`
- Text: `#F2F8FA` (utama), `#A8BCC6` (muted), `#7E98A5` (dim)
- CTA primary text on turquoise: `#062628` (kontras kuat)

## Typography
- Font: `Plus Jakarta Sans` (system fallback)
- Body: 16px, line-height 1.7
- Heading: tegas, tracking rapat secukupnya, hierarki jelas
- Hindari dekorasi tipografi berlebihan

## Layout & UI
- Container: max 1200px, header 76px
- Radius: 16 / 10 / 8px
- Mobile-first, tap target nyaman, grid responsif
- Hero: editorial, left-aligned default, tanpa starfield/glow dekoratif
- Komponen: card, border halus, accent line seperlunya (tanpa glow berlebihan/gradient dekoratif)
- Motion: hover/fade singkat; hormati `prefers-reduced-motion`

## Content & Tone
- Edukasi Web3/NFT yang jelas, publik, non-spekulatif
- Hindari klaim palsu, angka/tokenomics fiktif, janji hasil
- Bahasa Indonesia, ringkas, mudah dipahami

## Guardrails
- Tanpa em dash
- Tanpa backend/auth/login/DB/wallet/marketplace
- Tetap statis (Astro SSG)
