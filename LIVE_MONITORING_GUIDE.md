# LIVE MONITORING GUIDE - YUZORA AI

Panduan cek website publik setelah deploy.

## Prasyarat
- Website sudah di-deploy dan punya URL publik nyata (`*.pages.dev` atau custom domain).
- Jangan gunakan URL contoh.

## Cara Pakai
Dari root project:
```cmd
node scripts/operations/live-check.mjs --url https://<url-publik-nyata>
```
Atau lewat launcher: `YUZORA-OPS.cmd` -> menu 8.

## Yang Dicek (pasif)
- HTTPS
- Status halaman: `/`, `/tentang/`, `/edukasi/`, `/roadmap/`, `/komunitas/`, `/faq/`, `/disclaimer/`, beberapa artikel sampel, `/sitemap.xml`, `/robots.txt`, route 404
- Header keamanan: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- Marker konten sitemap/robots

## Batasan
- Hanya hostname URL yang diberikan yang dicek.
- GET request pasif, interval 250ms.
- Tidak ada scanning agresif.
- Tidak mengecek perilaku interaktif browser (menu/search/filter) - cek manual di browser.

## Output
- Laporan: `reports/deployment/live-check-<timestamp>.md`
- Salinan terbaru: `reports/deployment/LIVE_VERIFICATION_REPORT.md`

## Jika URL Belum Ada
Output: `NOT TESTED - PUBLIC URL REQUIRED`.
Catat di `release/POST_DEPLOYMENT_CHECKLIST.md`.

## Setelah PASS
Lanjutkan checklist manual di `release/POST_DEPLOYMENT_CHECKLIST.md` (navigasi, visual, link sosial, form/filter interaktif).