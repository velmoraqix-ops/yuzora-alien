# YUZORA AI — Education Content Guide

Panduan kelola konten Education Center (file-based, tanpa CMS/admin).

## Lokasi Utama

- Integrasi data utama: `src/data/education.ts`
- Tipe data: `src/data/education/types.ts`
- Kategori: `src/data/education/categories.ts`
- Learning paths: `src/data/education/learning-paths.ts`
- Artikel: `src/data/education/articles/*.ts` (1 file per artikel)
- Halaman daftar: `src/pages/edukasi.astro`
- Halaman detail: `src/pages/edukasi/[slug].astro`

## Struktur Kategori (7)

ID kategori (dipakai di data):
- `nft-fundamentals` — NFT Fundamentals
- `blockchain-fundamentals` — Blockchain Fundamentals
- `crypto-wallet` — Crypto & Wallet Fundamentals
- `nft-marketplace` — NFT Marketplace & Creation
- `web3-ecosystem` — Web3 Ecosystem
- `nft-security` — NFT Security & Safety
- `advanced-nft` — Advanced NFT Knowledge

Edit kategori di `src/data/education/categories.ts`. Jumlah artikel per kategori dihitung otomatis dari data artikel (`countArticlesByCategory`).

## Struktur Artikel

Setiap artikel dibuat dengan `defineArticle({...})` dan wajib punya field:
- `id` (unik)
- `slug` (unik, jadi URL `/edukasi/<slug>`)
- `title`
- `description`
- `category` (harus salah satu ID kategori)
- `level` (`beginner` | `intermediate` | `advanced`)
- `readingTime` (angka menit)
- `updatedAt` (`YYYY-MM-DD`, isi saat konten ditulis/ditinjau)
- `tags` (string[])
- `keywords` (string[])
- `content` (array ContentBlock)
- `keyTakeaways` (string[])
- `references` ({ title, url, source }[])
- `relatedArticles` (slug artikel terkait, min 2)
- `previousArticle` / `nextArticle` (slug atau `undefined`)

`defineArticle` otomatis mengisi field kompatibilitas (`excerpt`, `published`, `created`, `updated`, `body`).

## Format ContentBlock

`content` mendukung blok aman (tanpa raw HTML):
- `{ type: 'paragraph', text }`
- `{ type: 'heading', level: 2|3, text, id }` (muncul di TOC)
- `{ type: 'list', ordered?: boolean, items: string[] }`
- `{ type: 'table', headers: string[], rows: string[][] }`
- `{ type: 'note', title?, text }`
- `{ type: 'warning', title?, text }`
- `{ type: 'quote', text }`

Gunakan `heading` dengan `id` unik (kebab-case) agar TOC/anchor bekerja.

## Cara Edit Artikel

1. Buka file artikel di `src/data/education/articles/<slug>.ts`.
2. Ubah field yang perlu.
3. Jika ubah konten bermakna, update `updatedAt`.
4. Simpan.

## Cara Menambah Artikel Baru

1. Buat file baru: `src/data/education/articles/<slug-baru>.ts`.
2. Isi dengan `defineArticle({ ... })` dan export const unik.
3. Daftarkan di `src/data/education.ts`:
   - tambah import
   - tambah ke array `articles` (urutan array = urutan prev/next default kurikulum)
4. Tambahkan slug ke `relatedArticles` artikel lain yang relevan.
5. Set `previousArticle`/`nextArticle` agar navigasi berantai benar.
6. (Opsional) Masukkan slug ke learning path di `src/data/education/learning-paths.ts`.
7. Jalankan build.

## Cara Mengubah Kategori

- Edit `src/data/education/categories.ts` (title, description, level, icon).
- Jika menambah kategori baru: update type `ArticleCategory` dan `CategoryIcon` di `src/data/education/types.ts`, lalu tambah di `categories.ts`.

## Cara Mengubah Learning Path

- Edit `src/data/education/learning-paths.ts`.
- `articleSlugs` harus berisi slug artikel yang valid.

## Cara Mengganti Referensi

- Edit array `references` pada file artikel terkait.
- Gunakan sumber tepercaya (prioritas: ethereum.org, docs resmi). Jangan pakai URL palsu.

## Cara Memperbaiki Relasi Artikel

- `relatedArticles`: array slug (pastikan slug ada).
- `previousArticle` / `nextArticle`: slug atau `undefined`.
- Cek semua slug valid: jalankan `npm run build` (build gagal/halaman error jika import/slug bermasalah).

## Cara Mengubah Estimasi Waktu Baca

- Ubah angka `readingTime` (menit) di file artikel.

## Menjalankan Setelah Perubahan

```bash
npm install
npm run dev      # cek lokal
npm run build    # wajib: validasi static build & routing
npm run preview  # preview hasil build
```

`npm run build` menghasilkan halaman statis untuk semua slug artikel lewat `getStaticPaths()` di `src/pages/edukasi/[slug].astro`.

## Catatan Akurasi Konten

- NFT = token non-fungible; jangan sebut NFT selalu gambar.
- Kepemilikan token ≠ hak cipta otomatis.
- ERC-721/ERC-1155 = standar ekosistem Ethereum/EVM (bukan semua blockchain).
- Jangan janji keuntungan; risiko/likuiditas bisa tinggi.
- Jangan minta/ajarkan berbagi seed phrase/private key.