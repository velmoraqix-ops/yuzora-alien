# YUZORA AI — PRODUCTION CHECKLIST

Daftar periksa sebelum meluncurkan website ke produksi.

## Konten & QA
- [ ] Artikel (29): Cek semua slug, kategori, level, dan relasi prev/next.
- [ ] Roadmap: Pastikan semua phase `COMING SOON`.
- [ ] Komunitas: Cek 10 panduan dan 5 kanal sosial.
- [ ] FAQ: Pastikan ada 15 pertanyaan dan jawaban.
- [ ] Disclaimer: Pastikan 5 poin wajib ada.
- [ ] Tautan: Cek semua link internal (nav, footer, edukasi, faq cta).

## Konfigurasi (Wajib sebelum live)
- [ ] Isi `siteConfig.siteUrl` di `src/data/site.ts`.
- [ ] Isi `socialLinks` (Discord, Telegram, X, Instagram, YouTube) di `src/data/site.ts`.
- [ ] Cek logo & favicon (`public/favicon.svg`, `public/favicon.ico`).
- [ ] Cek `public/images/og-default.svg`.

## Teknis & Performa
- [ ] Build sukses: `npm run build`.
- [ ] Audit Lighthouse (Desktop & Mobile) skor ≥ 90.
- [ ] Cek responsivitas di layar mobile kecil (320px) hingga desktop besar.
- [ ] Cek konsol browser: tidak ada error merah (Missing assets/JS errors).
- [ ] Cek accessibility: `skip-link` bekerja, navigasi keyboard lancar.
- [ ] Cek `sitemap.xml`: Pastikan URL absolut (setelah domain diisi).
- [ ] Cek `robots.txt`: Pastikan baris Sitemap mengarah ke URL absolut.

## SEO & Metadata
- [ ] Title & Meta Description ada di semua halaman.
- [ ] OG Image & OG Meta ada di semua halaman.
- [ ] JSON-LD `WebSite` & `Article` (di halaman detail edukasi).
- [ ] Link Canonical & `og:url` aktif (setelah domain diisi).

## Hosting
- [ ] Tentukan target (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
- [ ] Hubungkan repository.
- [ ] Atur build command: `npm run build`.
- [ ] Atur output directory: `dist`.
- [ ] Atur environment variables (jika ada).
