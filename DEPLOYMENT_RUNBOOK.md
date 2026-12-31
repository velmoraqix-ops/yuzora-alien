# DEPLOYMENT RUNBOOK - YUZORA AI

Runbook deploy/update website YUZORA AI ke Cloudflare Pages.

## Status Prasyarat (saat ini)
- Project build/QA/release lokal: VERIFIED (lihat `PRODUCTION_STATUS.md`).
- Cloudflare account/project: NEEDS CONFIGURATION (owner).
- Domain/siteUrl: NEEDS CONFIGURATION (owner).
- Public URL/live check: NOT TESTED.

## A. Direct Upload (Dashboard) - disarankan untuk owner non-technical
1. Jalankan `YUZORA-OPS.cmd` -> menu 3 (Full Pre-Release Check). Pastikan `READY FOR RELEASE`.
2. Menu 4 (Create Release Package) lalu menu 5 (Verify Release ZIP).
3. Login Cloudflare dashboard (akun owner): https://dash.cloudflare.com/
4. Workers & Pages -> Create/Pages -> Direct Upload.
5. Upload `release/current/YUZORA_AI_CLOUDFLARE_UPLOAD.zip` (atau `release/YUZORA_AI_CLOUDFLARE_UPLOAD.zip`).
6. Deploy, catat URL `*.pages.dev`.
7. Jalankan menu 8 (Check Live Website) dengan URL publik tersebut.
8. Isi checklist `release/POST_DEPLOYMENT_CHECKLIST.md`.

Catatan: Dashboard menerima ZIP/folder. ZIP ini berisi isi `dist/` (root `index.html` + `_headers`).

## B. Wrangler CLI (opsional, lebih cepat)
Prereq: Node/npm tersedia, akun Cloudflare owner.

Login (interaktif, resmi; tidak menyimpan token di repo):
```cmd
npx wrangler login
```

Buat project Pages (sekali, jika belum ada):
```cmd
npx wrangler pages project create yuzora-ai
```
Pilih production branch sesuai kebutuhan saat diminta. Untuk Direct Upload flow, branch production tetap perlu dipilih saat project dibuat.

Cek project:
```cmd
npx wrangler pages project list
```

Deploy (folder `dist/`, BUKAN ZIP):
```cmd
npx wrangler pages deploy dist --project-name=yuzora-ai
```

Catatan penting:
- Wrangler CLI deploy menerima folder aset (`dist/`), bukan ZIP.
- Project name harus sesuai project Cloudflare yang tersedia.
- Jangan kirim token/password via chat; jangan simpan credential di source.
- Script ops (`menu 7 -> B`) akan minta konfirmasi `DEPLOY` sebelum menjalankan deploy.

## C. Preview Lokal
Astro preview:
```cmd
npm run preview
```
Ops menu 6 menjalankan ini.

Cloudflare-style local preview (opsional, jika butuh cek behavior Pages):
```cmd
npx wrangler pages dev dist
```

## D. Update Workflow
1. Edit konten/source.
2. Menu 1 Build.
3. Menu 2 QA (atau menu 3 Full Pre-Release Check).
4. Menu 4 Create Release Package.
5. Menu 5 Verify Release ZIP.
6. Menu 9 Backup (opsional tapi disarankan sebelum perubahan besar).
7. Menu 7 Deploy (dengan konfirmasi).
8. Menu 8 Live Check dengan URL publik.

## E. Domain / HTTPS
- `*.pages.dev` HTTPS otomatis oleh Cloudflare setelah deploy.
- Custom domain: hubungkan di dashboard Cloudflare (owner action).
- Setelah domain final dipastikan owner:
  1. Update `siteUrl` di `src/data/site.ts` (sumber config URL/canonical saat ini).
  2. (Opsional) update `config/deployment.config.json` untuk catatan operasional.
  3. Build + QA + Release + Verify + Deploy ulang.
  4. Cek canonical/sitemap/robots/HTTPS di URL final.

Jangan mengarang domain. Jangan ubah DNS otomatis.

## F. Rollback
Lihat `ROLLBACK_GUIDE.md` dan menu 10.

## G. Jika Gagal
- Build gagal: cek error Astro, jalankan `npm run build` manual.
- QA gagal: jangan deploy; perbaiki issue.
- npm diblokir di PowerShell: script sudah pakai `cmd.exe /c npm ...`.
- Wrangler belum login: jalankan `npx wrangler login`.
- Project name conflict: cek `npx wrangler pages project list`, sesuaikan config.