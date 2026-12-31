# YUZORA AI — CONTENT MANAGEMENT

Panduan kelola konten non-edukasi dan konfigurasi global.

## Sumber konten tunggal

Semua konten live di satu file TypeScript. Edit di sini, bukan di markup halaman.

| File | Isi |
| --- | --- |
| `src/data/site.ts` | `siteConfig`, `navItems`, `navCtas`, `footerLinks`, `socialLinks` |
| `src/data/home.ts` | Konten halaman beranda |
| `src/data/about.ts` | Konten halaman Tentang |
| `src/data/roadmap.ts` | Roadmap (semua fase `COMING SOON`, tanpa target/tanggal) |
| `src/data/community.ts` | Kegiatan, nilai, panduan, CTA komunitas |
| `src/data/faq.ts` | 15 pertanyaan & jawaban |
| `src/data/disclaimer.ts` | Pernyataan disclaimer (edukasi umum, bukan nasihat keuangan/hukum) |

## Halaman yang menggunakan data

- Beranda: `src/pages/index.astro`
- Tentang: `src/pages/tentang.astro`
- Roadmap: `src/pages/roadmap.astro`
- Komunitas: `src/pages/komunitas.astro`
- FAQ: `src/pages/faq.astro` (melalui `FaqAccordion`)
- Disclaimer: `src/pages/disclaimer.astro`

## Aturan konten

- Bahasa Indonesia, tanpa klaim investasi/profit/ganti rugi.
- Jangan tambah fakta baru (angka, harga, tanggal, mitra, supply) tanpa konfirmasi pemilik.
- Roadmap: jangan isi target, aktivitas, atau tanggal. Status semua `COMING SOON`.
- Komunitas: 4 alasan keanggotaan, 6 nilai, 10 panduan. Kanal sosial: 5 (Discord, Telegram, X, Instagram, YouTube).
- FAQ: 15 item; jangan tambah/duka.
- Disclaimer: jangan ubah wajib berupa edukasi umum, bukan nasihat keuangan/hukum, risiko aset digital, tanggung jawab pengunjung, perubahan informasi.

## Mengisi kanal sosial resmi

1. Edit `socialLinks` di `src/data/site.ts`; set `url` saat link resmi diberikan.
2. Halaman komunitas dan footer otomatis menampilkan tautan aktif; fallback `Segera Hadir` saat `url` kosong.

## Mengisi domain resmi

1. Isi `siteConfig.siteUrl` di `src/data/site.ts`.
2. Sitemap otomatis menghasilkan `<loc>` absolut; robots menampilkan baris `Sitemap:` absolut.
3. Canonical dan `og:url` otomatis ikut aktif di semua halaman (BaseLayout).

## Cek setelah perubahan

```bash
npm run build
npm run preview
```
