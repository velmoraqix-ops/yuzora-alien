# SECURITY AUDIT REPORT - YUZORA AI

Tanggal audit: 2026-12-30 (lokal)
Scope: `E:\Ngoding\yuzora-ai` (source, config, public, dist, package, release ZIP)
Mode: defensive, read-only audit -> hardening -> verifikasi regresi. Tidak ada deploy, tidak ada serangan live.

## Ringkasan Eksekutif
- Postur proyek: situs statis Astro (SSG), tanpa backend/auth/DB/form/wallet logic. Permukaan serangan runtime kecil.
- Temuan terverifikasi: 2 issue hardening (diperbaiki), 1 risiko supply-chain build-time (tidak bisa diperbaiki aman tanpa breaking change), sisanya bersih / by design.
- Tidak ada klaim "100% aman". Verifikasi live/header Cloudflare publik: NOT TESTED (tanpa URL publik/akses deploy).

## Attack Surface Map (Verified)
- Runtime app: statis HTML/CSS/JS hasil build. JS client-side hanya menu mobile (`Navbar.astro`) dan filter/pencarian edukasi (`src/pages/edukasi.astro`).
- Input user runtime: query string (`category`, `q`, `level`) dipakai untuk filter client-side; ditulis ke `value`/`textContent`/class/style DOM API, bukan `innerHTML`.
- Konten dinamis build-time: data TS lokal (`src/data/*`), termasuk artikel dan skema JSON-LD.
- External surface: link keluar resmi (Instagram/TikTok, referensi artikel) dengan `target="_blank" rel="noopener noreferrer"`; Google Fonts CSS/font.
- Hosting target: Cloudflare Pages Direct Upload (security headers via `public/_headers`).
- Tidak ada: form submission, auth/session/cookie, API backend, database, upload file, payment/wallet, secret/env runtime.

## Findings Register

| ID | Severity | Status | Area | Temuan | Bukti | Aksi |
|---|---|---|---|---|---|---|
| V-001 | Low | FIXED | HTTP security headers | Tidak ada header keamanan eksplisit untuk hosting statis. | `public/_headers` tidak ada; `dist/_headers` tidak ada sebelum hardening. | Tambah `public/_headers` (Cloudflare): `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic/geo/payment/usb disabled), `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none`. |
| V-002 | Low | FIXED | JSON-LD / HTML injection defense-in-depth | JSON-LD disisipkan via `set:html={JSON.stringify(...)}` tanpa escape `<`. Data saat ini trusted/static (tidak ada input user), tapi ini hardening pencegahan `</script>` breakout. | `src/layouts/BaseLayout.astro` sebelum fix: `set:html={JSON.stringify(baseSchema)}`. | Escape `<` menjadi `\u003c` untuk `baseSchema` dan `schema`. Verifikasi dist rebuild tetap berisi JSON-LD valid. |
| V-003 | Medium (build-time supply chain) | ACCEPTED / NOT SAFELY FIXABLE NOW | Dependency | `npm audit` melaporkan 5 vulnerability (3 moderate, 2 high) pada transitive deps build-time: `css-what`, `css-select`, `domutils`, `svgo` (rantai Astro). | `npm audit` (2026-12-30): 5 vulns; `npm audit fix --force` mengusulkan install `astro@5.15.9` (downgrade/breaking, tidak aman). `astro` saat ini `7.5.5` (latest 7.x saat cek). | Tidak dipaksa fix breaking. Risiko dibatasi: hanya toolchain build lokal, tidak dieksekusi end-user runtime, input SVG lokal terkontrol. Rekomendasi: upgrade saat Astro 7.x merilis rantai deps aman / advisory clear. |
| V-004 | Info | BY DESIGN / OWNER CONFIG | SEO metadata | `siteConfig.siteUrl` kosong => canonical/og:url absolut/sitemap URL absolut tidak dipaksa. | `src/data/site.ts` (`siteUrl: ''`), `src/pages/sitemap.xml.ts` fallback relatif. | Bukan bug keamanan. Isi `siteUrl` setelah domain final, rebuild, upload ulang. |
| V-005 | Info | VERIFIED CLEAN | Secrets / sensitive data | Tidak ditemukan secret/token/private key di source/public/config/release source files yang diaudit. | `rg` pola key/token/private key pada `src/public/config/package/qa-check`; `.env*` di-ignore; tidak ada `.env` di repo. | Tidak ada aksi. Tetap jangan commit `.env`/credential. |
| V-006 | Info | VERIFIED CLEAN | External links | Semua link `target="_blank"` memiliki `rel="noopener noreferrer"`. | `rg target=_blank src` (7 hasil, semua punya rel noopener noreferrer). | Tidak ada aksi. |
| V-007 | Info | VERIFIED CLEAN | DOM XSS sinks | Tidak ada `innerHTML/outerHTML/eval/document.write/new Function/insertAdjacentHTML/javascript:` di source. | `rg` sink pattern pada `src` kosong; filter edukasi pakai `value`, `textContent`, `classList`, `style.display`. | Tidak ada aksi. |
| V-008 | Info | VERIFIED CLEAN | Forms / data collection | Tidak ada form action backend, tidak ada pengumpulan data user, tidak ada cookie/storage auth. | Audit source pages/components. | Tidak ada aksi. |
| V-009 | Low | ACCEPTED TRADEOFF | CSP strength | CSP memakai `'unsafe-inline'` untuk `script-src` dan `style-src` karena Astro menghasilkan inline script/style pada build saat ini. | `dist/index.html` berisi inline `<script type="module">` dan inline `<style>`; `public/_headers` CSP. | Diterima untuk kompatibilitas. Penguatan lanjutan (nonce/hash/externalize) butuh perubahan pipeline; evaluasi saat ada kebutuhan. |

## Hardening yang Diterapkan
- `src/layouts/BaseLayout.astro`: escape `<` pada JSON-LD payload (`\u003c`) untuk mencegah script-tag breakout defense-in-depth.
- `public/_headers`: header keamanan Cloudflare Pages.
- `package.json` / `package-lock.json`: update `astro` ke `7.5.5` (patch line 7.x). Tidak menghilangkan 5 audit vuln transitive karena fix aman tidak tersedia.

## Verifikasi Regresi (Lokal)
- `npm run build`: PASS (37 pages).
- `node qa-check.mjs`: PASS (`37 pages, 1284 internal links, 29 articles, 15 FAQ, roadmap 6 phases, IG+TikTok live, sitemap+robots`).
- Cek dist: `_headers` ikut ter-copy ke `dist/_headers`; `404.html` berisi `noindex`; tidak ada sourcemap/env/inline event handler/meta refresh berbahaya.
- Release ZIP diregenerasi dari `dist/`: `release/YUZORA_AI_CLOUDFLARE_UPLOAD.zip` (369,283 bytes, SHA256 `78718B790C29FAF16E873995B8D0E8DD0571DBCD69B528C7CB6A8D5FCAA5124F`), berisi `_headers` di root.

## Tidak Diuji / Batasan
- NOT TESTED: header aktif di response Cloudflare publik (butuh deploy + URL publik).
- NOT TESTED: CSP/HSTS enforcement di browser pada domain live.
- NOT TESTED: perilaku CDN/cache edge Cloudflare.
- `npm audit` vulnerability chain masih ada (build-time transitive) karena belum ada fix non-breaking.

## Rekomendasi Berikutnya (Owner/Dev)
1. Deploy ZIP terbaru lalu jalankan `release/POST_DEPLOYMENT_CHECKLIST.md` + cek response headers live.
2. Isi `siteUrl` di `src/data/site.ts` setelah domain final, rebuild, regenerate ZIP.
3. Pantau update Astro/deps; ulang `npm audit` saat update dependency.
4. Jika ingin CSP lebih ketat, pindahkan inline script ke asset/module nonce-based (perlu perubahan build/hosting strategy).
