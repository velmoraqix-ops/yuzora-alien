# OPS GUIDE - YUZORA AI

Panduan operasi harian untuk website YUZORA AI (Windows).

## Cara Mulai
1. Buka folder project: `E:\Ngoding\yuzora-ai`
2. Jalankan: `YUZORA-OPS.cmd` (double-click)
3. Pilih menu dengan angka 1-12.

Launcher otomatis set working directory ke folder project dan memakai Node.js dari PATH.

## Prasyarat
- Node.js terpasang (`node --version`)
- npm tersedia (`npm --version` dipanggil via `cmd.exe` di dalam script)
- Dependency terpasang (`npm install` bila `node_modules` belum ada)

## Menu
1. **Build Website** - Jalankan `npm run build` (Astro). Simpan report ke `reports/build/`.
2. **Run Quality Assurance** - Jalankan `node qa-check.mjs` yang sudah ada. Simpan report ke `reports/qa/`.
3. **Full Pre-Release Check** - Cek Node/npm/file/deps, build, QA, struktur dist, `_headers`, sitemap/robots/favicon/404/artikel, scan secret. Hasil: `READY FOR RELEASE` atau `RELEASE BLOCKED`.
4. **Create Release Package** - Jalankan QA gate, lalu buat ZIP dari isi `dist/` ke `release/current/`. Arsipkan ZIP lama ke `release/archive/`. Tulis manifest + history.
5. **Verify Release ZIP** - Validasi integritas ZIP, root `index.html`, file penting, kecocokan dengan `dist/`, scan secret, SHA256. Laporan: `reports/qa/RELEASE_VERIFICATION.md`.
6. **Preview Website Locally** - Jalankan `npm run preview` (Astro) untuk cek lokal. Stop dengan Ctrl+C.
7. **Deploy to Cloudflare Pages** - Pilih metode: A) Manual dashboard upload (ZIP) atau B) Wrangler CLI (`npx wrangler pages deploy dist --project-name=<name>`). Wajib konfirmasi ketik `DEPLOY`.
8. **Check Live Website** - Cek URL publik (status, headers, sitemap/robots, 404, HTTPS). Butuh URL nyata dari owner.
9. **Backup Current Release** - Salin release current ke `release/archive/` dengan metadata SHA256.
10. **Rollback Guide** - Lihat daftar backup + langkah rollback aman.
11. **View Deployment Status** - Lihat config, status dist/release/report, next steps.
12. **Exit**.

## Perintah Manual (opsional)
Jalankan dari root project:
```cmd
node scripts/operations/build.mjs
node scripts/operations/qa.mjs
node scripts/operations/pre-release.mjs
node scripts/operations/release.mjs
node scripts/operations/verify-release.mjs
node scripts/operations/backup.mjs
node scripts/operations/rollback.mjs
node scripts/operations/status.mjs
node scripts/operations/deploy.mjs --wrangler
node scripts/operations/live-check.mjs --url https://<url-publik>
```

## Struktur Operasional
- `scripts/operations/` - script operasi
- `config/deployment.config.json` - config deploy
- `release/current/` - ZIP release aktif
- `release/archive/` - backup release lama
- `reports/` - laporan build/qa/deploy/security
- `release/RELEASE_HISTORY.md` - histori release

## Aturan Aman
- Jangan deploy sebelum QA PASS.
- Jangan deploy tanpa konfirmasi `DEPLOY`.
- Jangan simpan token/password di repo.
- Jangan ubah DNS/domain tanpa konfirmasi owner.
- Jangan hapus backup otomatis.