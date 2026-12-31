# DEPLOYMENT GUIDE — YUZORA AI

Panduan deploy static Astro untuk YUZORA AI. Fokus: aman, murah, mudah dipelihara.

## 1. Status Saat Ini (Faktual)
- Build produksi: **VERIFIED** (`npm run build`, 37 halaman)
- QA lokal: **VERIFIED** (`node qa-check.mjs`)
- Output static: `dist/`
- Hosting terkonfigurasi: **BELUM** (tidak ada akses akun owner)
- Public URL: **BELUM ADA**
- Domain (`siteUrl`): **BELUM DIISI** (`src/data/site.ts`)

> Jangan klaim online sebelum URL publik diuji.

## 2. Hosting yang Dipilih (Rekomendasi Utama)
### Rekomendasi utama: Cloudflare Pages — Direct Upload (drag-and-drop) / Git Integration
**Alasan:**
- Cocok untuk Astro static output (`dist/`) tanpa backend.
- Build preset Astro resmi: build command `npm run build`, output `dist` (Cloudflare Pages build config docs).
- Mendukung custom domain + HTTPS.
- Workflow mudah untuk owner: drag-and-drop folder `dist` dari dashboard (tanpa CLI) atau Git integration.
- Biaya: plan Free tersedia untuk penggunaan Pages static (cek dashboard/pricing Cloudflare saat deploy; jangan asumsikan kuota lama).

**Catatan resmi (Cloudflare docs):** halaman Direct Upload Pages menyebut untuk static site baru Cloudflare juga merekomendasikan Workers Static Assets; namun Cloudflare Pages Direct Upload tetap didokumentasikan dan mendukung deploy via dashboard drag-and-drop / Wrangler. Untuk kebutuhan owner saat ini (tanpa CLI/login kompleks), **Cloudflare Pages drag-and-drop** paling sederhana.

### Alternatif
| Platform | Cocok? | Catatan |
|---|---|---|
| Netlify | Ya | Drag-and-drop/Git mudah. Free plan: 300 credits/bulan (Netlify pricing resmi). Cukup untuk site kecil, tapi ada batas credit. |
| GitHub Pages | Ya | Gratis untuk static; butuh Git repo + workflow/actions atau branch publish. Cocok jika repo sudah ada. |
| Vercel | Ya | Bagus untuk static/framework; perlu akun/workflow. Cek limit Hobby saat setup. |

## 3. Prasyarat Proyek
- Node.js + npm
- Dependency sudah minimal: hanya `astro`
- Tidak perlu adapter SSR/backend/database

Install:
```bash
npm ci
```

Build:
```bash
npm run build
```

Preview lokal (opsional):
```bash
npm run preview
```

QA (opsional, direkomendasikan):
```bash
node qa-check.mjs
```

## 4. Konfigurasi Build (Terverifikasi)
- Build command: `npm run build`
- Output directory: `dist`
- Framework: Astro (static)
- Config: `astro.config.mjs` default (tanpa adapter SSR)

Jangan ubah ke SSR.

## 5. Cara Deploy (Cloudflare Pages — Drag & Drop, termudah)
1. Login ke Cloudflare Dashboard (akun owner).
2. Buka **Workers & Pages** > **Create application** > **Pages** > **Drag and drop your files**.
3. Nama project: mis. `yuzora-ai` (konfirmasi owner).
4. Upload folder `dist/` (atau zip isi `dist/`).
5. Deploy.
6. Uji URL `*.pages.dev` yang diberikan Cloudflare.

Catatan limit Direct Upload (docs Cloudflare): Wrangler max 20.000 file / 25 MiB per file; drag-and-drop max 1.000 file / 25 MiB per file. Project ini jauh di bawah limit.

## 6. Cara Deploy (Cloudflare Pages — Direct Upload via Wrangler)
Butuh login Cloudflare (akun owner) di mesin lokal:
```bash
npx wrangler login
npx wrangler pages project create
npx wrangler pages deploy dist
```
Jangan simpan token di source code.

## 7. Cara Deploy (Git Integration — setelah repo siap)
1. Buat repo Git (GitHub/GitLab) atas persetujuan owner.
2. Push source code (bukan secret).
3. Di Cloudflare Pages/Netlify/Vercel: connect repo.
4. Set:
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy otomatis tiap push ke branch produksi.

## 8. Git Workflow (Aman)
Status saat ini: project **belum** git repo.

Jika owner ingin pakai Git:
```bash
git init
git add .
git commit -m "chore: initial production-ready site"
```
Lalu buat remote repo private/public sesuai persetujuan owner:
```bash
git remote add origin <URL-REPO-OWNER>
git push -u origin <branch>
```

Aturan aman:
- Jangan force push.
- Jangan ubah remote tanpa izin owner.
- Jangan commit `.env`, token, password, API key, credential.
- `.gitignore` sudah mengabaikan `dist/`, `node_modules/`, `.env*`.

## 9. Konfigurasi Domain (Satu Sumber)
File: `src/data/site.ts`
```ts
siteUrl: '', // isi domain resmi saat sudah ada, contoh: 'https://yuzora.ai'
```

Aturan:
- Jangan isi domain palsu/contoh sebagai produksi.
- Jangan buat canonical/sitemap domain palsu.
- Saat kosong: canonical/OG absolut tidak dipaksa; sitemap/robots aman tanpa domain palsu.

Setelah domain final:
1. Isi `siteUrl`.
2. `npm run build`
3. `node qa-check.mjs` (opsional)
4. Deploy ulang `dist/`.
5. Verifikasi canonical, `og:url`, `sitemap.xml`, `robots.txt`.

### Custom domain di hosting
- Cloudflare Pages: tambah Custom Domain di dashboard project, ikuti instruksi DNS.
- Netlify/Vercel: tambah domain di settings, update DNS sesuai instruksi platform.
- HTTPS: otomatis via platform setelah domain aktif.

## 10. Sitemap / Robots / Canonical
- Sitemap source: `src/pages/sitemap.xml.ts` -> build: `dist/sitemap.xml`
- Robots source: `src/pages/robots.txt.ts` -> build: `dist/robots.txt`
- Canonical/OG URL: `src/data/site.ts` (`getCanonicalUrl`, aktif hanya jika `siteUrl` terisi)
- Setelah domain aktif, pastikan:
  - `https://domain/sitemap.xml` bisa dibuka
  - `https://domain/robots.txt` berisi `Sitemap: https://domain/sitemap.xml`

## 11. Favicon / Aset
- `public/favicon.svg` (monogram Y brand, sementara tapi beridentitas)
- `public/favicon-32.png`, `public/favicon.ico`, `public/apple-touch-icon.png`
- `public/images/og-default.svg`
- `public/images/yuzora-alien.png` (maskot tersedia)

Ganti dengan aset resmi owner bila ada, lalu build ulang.

## 12. Post-Deploy Checklist (URL publik)
- [ ] Homepage load normal (layout/warna/nav/logo)
- [ ] `/edukasi` search/filter/learning path
- [ ] 29 artikel bisa dibuka
- [ ] `/roadmap` 6 fase + disclaimer
- [ ] `/komunitas` IG/TikTok link benar
- [ ] `/tentang` `/faq` `/disclaimer` `/404`
- [ ] HTTPS aktif
- [ ] `/sitemap.xml` valid
- [ ] `/robots.txt` valid
- [ ] canonical/OG benar (setelah domain diisi)
- [ ] tidak ada broken link/asset
- [ ] mobile layout normal

## 13. Cara Update Website
1. Edit konten/source.
2. `npm run build`
3. `node qa-check.mjs`
4. Deploy ulang `dist/` (drag-and-drop) atau push Git (jika Git integration aktif).

Lokasi update konten:
- Artikel/kategori: `src/data/education/`
- Roadmap: `src/data/roadmap.ts`
- FAQ: `src/data/faq.ts`
- Home: `src/data/home.ts`
- Komunitas: `src/data/community.ts`
- Link sosial/domain: `src/data/site.ts`
- Halaman: `src/pages/`

## 14. Rollback
### Cloudflare Pages
- Buka project > Deployments.
- Pilih deployment sebelumnya yang sehat.
- Rollback/promote deployment itu (sesuai UI Cloudflare saat ini).

### Netlify/Vercel
- Buka Deploys/Deployments.
- Publish/deploy ulang versi sebelumnya yang sukses.

### Manual (drag-and-drop)
- Simpan arsip `dist/` dari release stabil.
- Upload ulang arsip stabil.

## 15. Keamanan
- Tidak ada backend/database/secret di proyek.
- Jangan masukkan token/API key ke repo/source.
- Gunakan login resmi platform (OAuth/dashboard), bukan credential hardcoded.
