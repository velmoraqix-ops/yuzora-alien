# ROLLBACK GUIDE - YUZORA AI

Rollback aman: tidak menghapus release aktif secara otomatis, dan selalu memerlukan konfirmasi pemilik.

## Lihat Daftar Backup
Jalankan:
```cmd
node scripts/operations/rollback.mjs
```
Output: daftar backup (terbaru dulu) + CURRENT RELEASE.

## Verifikasi Release yang Dipilih
Untuk memverifikasi ZIP backup secara standalone, jalankan dengan flag:
```cmd
node scripts/operations/rollback.mjs --zip "E:\Ngoding\yuzora-ai\release\archive\<backup>\YUZORA_AI_CLOUDFLARE_UPLOAD.zip"
```
Ini akan menjalankan validasi ZIP (integrity, root index, _headers, sitemap/robots/favicon/404, kecocokan dengan dist, secret scan, SHA256) dan menulis laporan ke `reports/qa/RELEASE_VERIFICATION.md`.

## Prosedur Rollback (Manual, memerlukan konfirmasi)
1. Pastikan release aktif saat ini memang ingin digantikan.
2. Pilih backup stabil (biasanya yang terbaru yang lolos verifikasi). Contoh:
   `release/archive/<backup>/YUZORA_AI_CLOUDFLARE_UPLOAD.zip`
3. Validasi backup (lihat contoh command di atas).
4. Jalankan konfirmasi eksplisit, misalnya ketik `ROLLBACK` atau ya sesuai prompt.
5. Upload ulang ZIP backup melalui metode deploy yang dipilih (dashboard Direct Upload atau `npx wrangler pages deploy <folder dengan ZIP>`. Perhatikan: CLI wrangler membutuhkan folder aset, bukan ZIP. Untuk deploy ZIP, gunakan dashboard atau ekstrak ZIP dulu ke folder, lalu deploy folder tersebut).
6. Verifikasi live (menu 8 dengan URL publik).
7. Catat status rollback di `release/RELEASE_HISTORY.md`.

## Dashboard Rollback (opsional)
Cloudflare Pages memiliki deployment history. Pemilik bisa memilih deployment sebelumnya dan rollback dari dashboard (fitur tersedia di dashboard, bila ada).

## Penting
- Jangan menghapus release lama tanpa izin.
- Jangan menghapus backup tanpa verifikasi.
- Jangan rollback tanpa konfirmasi pemilik.