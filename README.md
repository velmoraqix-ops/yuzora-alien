# YUZORA AI — Website Publik Statis

Website publik edukasi NFT, blockchain, cryptocurrency, dan Web3. Dibangun dengan Astro static SSG, konten file-based TypeScript, Bahasa Indonesia, tema Dark Cosmic.

**Tidak ada** admin, login, registrasi, database, CMS, wallet connection, marketplace, minting, payment, atau user progress.

## Quick Start

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output: ./dist/
npm run preview   # preview ./dist/
```

Node ≥ 22.23.4.

## Struktur

```text
src/
├── data/
│   ├── site.ts                 # siteConfig, nav, footerLinks, socialLinks (5 kanal)
│   ├── home.ts / about.ts / roadmap.ts / community.ts / faq.ts / disclaimer.ts
│   └── education/              # 7 kategori, 3 learning path, 29 artikel
│       ├── types.ts, categories.ts, learning-paths.ts
│       └── articles/*.ts
├── layouts/BaseLayout.astro    # SEO, OG, JSON-LD, Navbar, Footer
├── components/                 # PageHero, SectionHeading, FaqAccordion, dll.
├── pages/
│   ├── index.astro, tentang.astro, edukasi.astro, [slug].astro
│   ├── roadmap.astro, komunitas.astro, faq.astro, disclaimer.astro, 404.astro
│   └── sitemap.xml.ts, robots.txt.ts
└── styles/global.css
public/                         # favicon.svg, favicon.ico, images/og-default.svg
```

## Konten & Fitur

- 7 kategori, 29 artikel lengkap, 3 learning path.
- Pusat edukasi: pencarian, filter kategori & level, TOC aktif, progress bar baca, key takeaways, referensi, artikel terkait, prev/next.
- Roadmap: seluruh fase `COMING SOON`, tanpa target/tanggal/aktivitas yang dikarang.
- Komunitas: 4 alasan, 6 nilai, 10 panduan, 5 kanal resmi dengan fallback `Segera Hadir` sampai URL diisi.
- FAQ: 15 pertanyaan.
- Disclaimer: edukasi umum, bukan nasihat finansial/hukum, risiko aset digital, tanggung jawab pengunjung, perubahan informasi.
- SEO: title/description per halaman, OG/Twitter metadata, JSON-LD `WebSite` + `Article`, `sitemap.xml`, `robots.txt`. Canonical & `og:url` hanya dirender setelah domain resmi diisi.

## NEEDS CONFIGURATION (belum diberikan pemilik)

| Item | Lokasi |
| --- | --- |
| Domain resmi | `siteConfig.siteUrl` di `src/data/site.ts` |
| URL Discord, Telegram, X, Instagram, YouTube | `socialLinks` di `src/data/site.ts` |
| Favicon & aset brand final | `public/favicon.svg`, `public/favicon.ico` |
| Detail fase roadmap | `roadmapContent.phases` di `src/data/roadmap.ts` |
| Hosting / deployment target | belum ditentukan |

Jangan mengisi URL palsu, angka anggota, suplai NFT, harga, tanggal peluncuran, mitra, statistik, tokenomics, roadmap target, atau janji keuntungan.

## Panduan

- `EDUCATION_CONTENT_GUIDE.md` — kelola artikel, kategori, learning path.
- `CONTENT_MANAGEMENT.md` — kelola konten non-edukasi & kanal resmi.
- `FINAL_CONTENT_GUIDE.md` — ringkasan standar konten final PROMPT 03.
- `PRODUCTION_CHECKLIST.md` — langkah sebelum publish & verifikasi QA.
