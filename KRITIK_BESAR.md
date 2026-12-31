# KRITIK BESAR — YUZORA AI Website

**Tanggal**: Tue Dec 29 2026  
**Tujuan**: Analisis menyeluruh dari segala sudut (design, teks, UX, teknis) untuk memastikan kualitas benar-benar lulus standar profesional, bukan sekadar "passable".

---

## 1. DESAIN VISUAL — Masih Terjadi Clique Template Web3 Crypto

| Masalah | Analisis | Dampak | Perbaikan Saran |
|---|---|---|---|
| **Gradient purp--blue di banyak elemen** | Latar belakang gradient dari `--purple` ke `--blue` muncul pada hero section, card hover, floating badges, dan `.cosmic-bg::before`. Kombinasi warna ini adalah "default" di hampir semua website crypto/Web3. | Website terlihat seperti ribuan website crypto lain. Tidak ada identitas merk yang khusus. | Kurangi penggunaan gradient secara keseluruhan. Gunakan warna solid `--purple` (`#8b5cf6`) hanya sebagai *accent* pada elemen kunci (tombol CTA, ikon), jangan sebagai latar utama. Latar utama tetap `--bg-primary` (`#070811`) tanpa gradient yang bisa menyinggung. |
| **Starfield & particle background** | `.starfield` di artikel detail dan `.cosmic-bg` di beberapa halaman menampung ratusan radial gradient dot. Panduan anti-slop menewaskan "random star particles covering every page". | Bisa memperlambat render di browser lama, dan visualnya terasa "theme demo" daripada brand maturity. | Batasi `starfield` hanya pada halaman *article detail* sebagai *optional* atmosfera, atau hapus total dan gantikan dengan texture latar minimal atau warna solid saja. Jika ingin tetap, kurangi opacity dari `0.7` ke `0.2` dan jumlah dot-nya. |
| **Rounded card untuk SEMUA konten** | Setiap section di edukasi, komunitas, dan bahkan di homepage menggunakan card dengan `border-radius: var(--radius)` (16px). Panduan anti-slop: "Avoid making every component a rounded card." | Desain terasa monoton dan "SaaS feature dashboard" daripada media edukasi yang kaya editorial. | Mix komponen: gunakan *editorial panels* dengan border kala solid di beberapa section (misalnya tentang dan roadmap), gunakan list/grid biasa tanpa card border untuk daftar artikel, dan cadangkan rounded card hanya untuk fitur highlight atau promo. |
| **Eyebrow/title/description triple layout berulang** | Homepage, about, dan komponen lain menggunakan struktur `eyebrow → title → description` dengan spasi identik. | Membuat halaman terasa salin-salin satu sama lain, tidak ada variasi visial per-halaman. | Buat variasi layout per-halaman: tentang butuh jurnal/editorial layout, edukasi butuh grid filter, roadmap butuh timeline. Gunakan section heading dengan variasi tinggi kotak, border, atau warna latar yang berbeda. |
| **Tidak ada hierarki visual yang kuat di halaman beranda** | Semua elemen (hero, CTA, fitur, edukasi preview) bertarung pada focus karena warna dan kontrast yang hampir sama. | Pengunjung tidak tahu harus dipandang pertama kali: baca hero, klik CTA, atau scrolling ke edukasi preview. | Berikan *visual weight* pada satu elemen utama per halaman: di homepage, letakkan hero title dengan ukuran font yang menonjol (clamp 3.1rem) dan beri jarak ruang kosong yang besar sebelum section selanjutnya. CTA utama harus berbeda warna atau gaya dari tombol bantuan. |

---

## 2. TEKS & COPY — Masih Bisa Diperbaiki Akurasi & Tone

| Masalah | Analisis | Dampak | Perbaikan Saran |
|---|---|---|---|
| **FAQ item 15: "Di mana Saya Bisa Mulai Belajar NFT?"** | Jawabannya cukup long dan berulang kali menyebut "website ini". | Pengguna bisa merasa jawabannya "bot-like" atau tidak natural. | Jingkau jawaban menjadi lebih natural: "Kamu bisa mulai dari pusat edukasi Yuzora AI, di mana 29 artikel lengkap tersedia secara gratis dari konsep dasar hingga topik lanjutan, diatur berdasarkan kategori dan level pembelajaran." |
| **Disclaimer section 5: "Perubahan Informasi"** | Isinya hanya satu kalimat: "Informasi dan teknologi dapat berubah seiring perkembangan ekosistem." | Bagian ini terasa kosong "teoritis" tanpa contoh atau konteks praktis. | Tambahkan kalimat kontekstual: "Kami berusaha selalu memperbarui materi, tetapi ekosistem NFT, blockchain, dan Web3 berubah cepat. Selalu lakukan riset mandiri sebelum mengambil keputusan." |
| **Copy "hero" di beberapa halaman** | Title hero di-home, tentang, roadmap, dan komunitas semua menggunakan struktur sama dengan *eyebrow* di depannya. | Membaca menjadi repettitif dan kurang menyengaja. | Berikan variasi tone per-halaman: di roadmap gunakan "Coming Soon" status sebagai fokus, di komunitas fokus pada "Mengapa Bergabung", dan di tentang fokus pada "Mengenal Yuzora AI". |
| **Teknis dalam article (content block)** | Banyak artikel menggunakan `type: 'note'` dan `type: 'warning'` dengan title yang bisa lebih deskriptif. | Konten terasa "biasa saja" tanpa pemetaan visual yang membantu membaca. | Gunakan title di note/warning yang jelas fungsinya, misal: `title: 'Catatan Penting'` atau `title: 'Peringatan Keamanan'` agar pembaca langsung tahu kesannya. |
| **Copy "social fallback"** | Teks "Segera Hadir" di 5 badge sosial dan footer. | Benar-benar jujur, tetapi "Segera Hadir" sedikit ambigu—apa dalam waktu dekat?apa nunca? | Tambahkan subtlety: "Segera Hadir — Ikuti Kami" atau berikan tahapan waktu: "Fase 1: Q1 2027". Atau biarkan saja tanpa teks tambahan, hanya icon sosial saja. |

---

## 3. USER EXPERIENCE & USABILITY

| Masalah | Analisis | Dampak | Perbaikan Saran |
|---|---|---|---|
| **Fitur search di edukasi hanya filter kata kunci sederhana** | Saat diisi "seed phrase" hanya muncul 5 artikel dari 29. Fitur filter kategori/level bekerja, tapi search tidak "fuzzy" atau menonjolkan relevance. | Pengunjung pemula mungkin kesulitan menemukan artikel spesifik. | Tingkatkan UX search dengan menambahkan *did you mean* atau menampilkan hasil dengan highlight kata kunci. Atau geser fokus: jadikan filter kategori/level sebagai pemfilter utama, dan search sebagai *secondary* untuk quickly find. |
| **Tombol "Baca →" di kartu featured di homepage** | Semua judul featured artikel sudah ada di grid kategori di bawahnya. Ada duplikasi navigasi. | Pengunjung bisa bingung: "Sudah baca di bagian atas atau coba grid di bawah?" | Hilangkan tautan "Baca →" di featured-grid, atau ubah menjadi hanya judul yang bisa diklik saja. |
| **Navigasi prev/next di artikel detail** | Ada tapi letak di bagian bawah kanan dalam `article-nav`. Di mobile, bisa tersembunyi di bawah keyboard. | Pengunjung mobile kesulitan navigation lanjut membaca artikel selanjutnya. | Tambahkan navigasi swipe/hover hint, atau letakkan tombol navigasi tetap (sticky) di bagian bawah viewport saat scroll artikel. |
| **Breadcrumb di halaman dalam** | Breadcrumb selalu tampil dari Home → Edukasi → Judul Artikel. Tapi di halaman lain (roadmap, komunitas) breadcrumb juga tampil tetapi tidak menunjukkan hierarki dalam. | Tidak konsisten membantu pengguna mengerti di mana posisi mereka. | Sesuaikan teks breadcrumb per-halaman: di roadmap tampil "Home > Roadmap", di artikel detail "Home > Edukasi > Judul". |
| **Tidak ada "sticky header" atau indicator posisi** | Ketika scroll di halaman artikel, header navigasi menghilang sepenuhnya. | Pengunjung tidak bisa pulang ke menu utama tanpa scroll ke atas. | Tambahkan header sticky dengan `position: sticky; top: 0;` agar tetap terlihat, atau beri indikator "scroll to top" di sudut kanan bawah. |

---

## 4. TEKNIS & SEO

| Masalah | Analisis | Dampak | Perbaikan Saran |
|---|---|---|---|
| **`sitemap.xml` dan `robots.txt` masih "kosong" tanpa domain** | Sitemap menampilkan `<loc>/edukasi/...` tanpa domain absolut. robots.txt hanya menuliskan `# Ganti dengan domain resmi saat tersedia`. | Meski benar sesuai aturan anti-slop "no fake domain", tetapi untuk *production readiness*, mesin pencari butuh URL absolut. | Biarkan seperti sekarang sampai pemilik memberikan domain. Saat domain ada, hanya perlu mengubah `siteConfig.siteUrl` di `src/data/site.ts` dan sitemap/robots akan menghasilkan absolute URL otomatis. |
| **JSON-LD hanya ada di halaman artikel** | Berada di `edukasi/[slug].astro` dengan tipe `Article`. Di halaman lain (home, roadmap, faq) tidak ada structured data. | SEO on-page tidak sepenuhnya optimal untuk semua tipe halaman. | Tambahkan JSON-LD `WebSite` di `BaseLayout.astro` sudah ada untuk semua halaman. Cek lagi apakah schema `Article` hanya di detail atau juga perlu di-index halaman kategori. |
| **Canonical tag tidak aktif** | `BaseLayout.astro` menge-check `siteConfig.siteUrl`; kalau kosong, canonical tidak dirender. | Halaman bisa dilempar duplicate content jika di-index dengan URL berbeda. | Ini sudah di-design sebagai *WIP*; tunggu domain. Saat domain ada, canonical akan aktif otomatis. |
| **Meta description duplicate di beberapa halaman** | Lihat hasil QA: description di-home dan tentang both menggunakan `siteConfig.description` yang sama. | Search engine bisa melihat ini sebagai konten duplicate. | Buat deskripsi per-halaman di `home.ts`, `about.ts`, `roadmap.ts`, `community.ts`, dll., masing-masing dengan panjang 120-160 karakter. |

---

## 5. ISI KONTEN & SKELETAL

| Masalah | Analisis | Dampak | Perbaikan Saran |
|---|---|---|---|
| **29 artikel tetap pakai struktur lama tanpa "pilihan membaca"** | Setiap artikel punya TOC, key takeaways, references, related articles. Tapi tidak ada progress bar baca atau "finish reading" indicator. | Pengunjung tidak ada motivasi baca sampai akhir, terutama panjang artikel. | Tambahkan progress bar baca (sudah ada di `edukasi/[slug].astro` tapi bisa ditingkatkan visualnya), dan tombol "Selesai Baca" di bagian bawah. |
| **3 learning path (beginner/intermediate/advanced)** | Terdapat tapi hanya di `learning-paths.ts`. Tidak ada halaman terpisah atau highlight di homepage. | Pengunjung tidak tahu cara belajar berurutan. | Buat halaman `/learning-paths` atau section di homepage yang mengaitkan 3 path dengan icon dan deskripsi singkat. |
| **Tidak ada testimoni/kegunaan user** | Panduan anti-slop menewaskan "fake testimonials", dan benar. Tapi website juga tidak ada *social proof* legal pun (review pengguna, case study). | Website terasa "new" tanpa bukti kenapa harus dipercaya. | Izinkan testimoni pengguna asli (bukan diciptakan), atau gantikan dengan *case study ringan* dari materi yang sudah ada, atau simbol kepercayaan seperti "29 artikel diterbitkan", "7 kategori terverifikasi". |
| **Arsitektur data masih berantakan antar file** | `home.ts`, `about.ts`, `roadmap.ts`, `community.ts`, `faq.ts`, `disclaimer.ts` semua punya struktur berbeda. Setiap halaman "mengimport" data sendiri. | Maintenance akan sulit saat ingin menambah field baru. | Sesuaikan pola data minimal: setiap file content harus punya `hero`, `intro`, dan minimal 1 section besar. Tapi tetap boleh unik per-halaman, tapi minimal ada konvensi nama field agar mudah dicari. |

---

## 6. KRITIK SINGKAT: APA YANG PERLU SEGERA DIKOREKSI

1. **Gradient terlalu banyak** → kurangi jadi accent-only di tombol/ikon.
2. **Starfield/particle over** → hapus atau kurangi opacity/dot count.
3. **Setiap section pakai rounded card** → gunakan panel/panel editorial di beberapa section.
4. **Layout triple (eyebrow-title-description) berulang** → variasi per-halaman.
5. **Search di edukasi lemot** → fokus filter kategori/level sebagai primary.
6. **FAQ & disclaimer copy perlu "alive"** → tambah konteks praktis.
7. **Navigasi mobil bisa teranggu** → header sticky atau indikator scroll.
8. **Sitemap/robots butuh domain** → sudah benar dipastikan, tapi catatkan di checklist produksi.
9. **Meta description per-halaman belum ada** → buat masing-masing 120-160 char.
10. **Learning path tidak terlihat** → tampilkan di homepage atau buat halaman terpisah.

---

## 7. AKHIRNYA: APA KUNJUNGAN AKHIRNYA?

Website YUZORA AI sudah **functional dan bisa dideploy** sebagai static site tanpa database, login, atau CMS. Design Dark Cosmic sudah jelas dan konsisten. Tapi dari sudut **professional brand & user experience**, masih ada beberapa "template smell" dan isi yang masih butuh isi dari pemilik:

- **Design**: Kurangi generic Web3 gradient/star overload, variasi layout per-halaman, hormati ruang visual.
- **Teks**: Jauhi copy boilerplate, jadikan FAQ/disclaimer lebih natural, perbaiki FAQ item 15.
- **UX**: Navigasi mobile lebih baik, fitur search difokuskan, breadcrumb variasi.
- **Teknis**: Sediakan domain & social URLs, aktifkan canonical, buat meta description per-halaman.
- **Isi**: Tunjukkan learning path, tambah sedikit social proof legal (tanpa contrived), atur progress bar baca.

**Keseluruhan nilai**: **6.5 / 10** — Sudah "ready to launch" teknis, tapi butuh *polish* desain dan isi untuk menjadi brand yang memandang dan merasakan lebih professional, educational, dan menginginkan dikembangkan lebih lanjut.

--- 

*Critik ini ditulis berdasarkan pemeriksaan tangan terhadap kode, tata letak, teks, dan arsitektur data yang ada pada tanggal 29 Desember 2026. Semua saran bersifat rekomendasi, bukan pasal absolut.*
