# Natal PERMATA Gideon 2026 — Undangan Digital

Website undangan digital untuk acara **Natal PERMATA Gideon 2026** dengan tema
**The Love That Found Us**.

## Status pengerjaan

- Undangan publik: **selesai** dengan nama/token tamu contoh di
  `src/data/mockInvitations.ts`.
- Buku ucapan Natal: terhubung langsung ke Google Spreadsheet melalui Google
  Apps Script Web App. Ucapan dibaca saat undangan dibuka, diperbarui setiap
  menit saat halaman aktif, dan dimuat ulang setelah form berhasil dikirim.
- Pengelolaan nama/token undangan masih berupa data contoh; dashboard admin
  untuk mengelola tamu belum dibuat.

## Google Spreadsheet — buku ucapan Natal

- `src/lib/googleSheetsConfig.ts` menyimpan satu URL Web App untuk API.
- `src/lib/wishesService.ts` menangani GET, POST, validasi data, dan pengurutan
  ucapan berdasarkan waktu terbaru.
- Form mengirim `nama`, `runggun`, dan `ucapan` sebagai
  `application/x-www-form-urlencoded`. Waktu dibuat oleh Apps Script.
- Form hanya menampilkan status berhasil jika Apps Script membalas `OK` dan
  ucapan yang baru dikirim terverifikasi kembali dari GET.
- Ucapan ditampilkan di daftar yang dapat di-scroll. Tombol muat ulang, fokus
  kembali ke halaman, dan polling satu menit memperbarui daftar tanpa perubahan
  kode.
- URL Web App bukan credential rahasia. Namun, karena endpoint POST publik,
  siapa pun yang mengetahui URL dapat mencoba mengirim data. Pembatasan spam
  yang kuat perlu diterapkan di Apps Script atau melalui backend terproteksi.
- API saat ini hanya mendukung baca (GET) dan tambah (POST). Fitur edit, hapus,
  pencarian, dan filter belum tersedia di server dan belum diklaim berfungsi.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Logo, musik, serta foto dan video galeri

- Logo PERMATA dan GBKP serta foto Pdt. Eliya disimpan secara lokal di `public/assets/`.
- Musik latar menggunakan `public/assets/the_mountain-christmas-637784.mp3` dan mulai diputar setelah tombol **Buka Undangan** ditekan.
- Efek salju berjalan halus setelah undangan dibuka dan mengikuti pengaturan reduced motion perangkat.
- Alamat acara ditampilkan sebagai `Sempakata, Kec. Medan Selayang, Kota Medan, Sumatera Utara 20133, Indonesia`.
- Letakkan foto atau video acara di `public/gallery/`, lalu daftarkan masing-masing media di array `GALLERY_ITEMS` pada `src/data/gallery.ts`. Foto dibuka melalui lightbox, sedangkan video memiliki kontrol putar langsung di galeri.
- Contoh foto: `{ id: "foto-1", type: "image", src: "/gallery/foto-1.jpg", title: "Momen kebersamaan", alt: "Momen kebersamaan" }`.
- Video latihan drama `latihandrama.mp4` dan `latihandrama2.mp4` sudah ditambahkan ke galeri.
- Folder `public` berarti aset disajikan oleh website. Foto tidak diunggah ke layanan pihak ketiga, tetapi akan bisa dilihat pengunjung setelah website di-deploy. Jangan taruh foto yang bersifat pribadi di sana.

## Mencoba undangan personal (data contoh)

| Token        | Nama Penerima     | Status   |
|--------------|-------------------|----------|
| `a8f92k3d`   | Carlo Sembiring   | Aktif    |
| `b7d31x9m`   | Danang Wijaya     | Aktif    |
| `c4e82m5p`   | Keluarga Ginting  | Aktif    |
| `d9f21p6q`   | Pendeta Eliya     | Aktif    |
| `nonaktif1`  | Contoh Nonaktif   | Nonaktif |

Contoh: `http://localhost:5173/i/a8f92k3d`

Token acak apa pun yang tidak terdaftar akan menampilkan halaman
"Undangan Tidak Ditemukan".

## Tautan dengan nama penerima

Anda juga dapat membuat tautan nama langsung, tanpa token, dengan format
`http://localhost:5173/nama-penerima`. Contoh:
`http://localhost:5173/permata-mkl` akan menampilkan sapaan **PERMATA MKL**.
Gunakan tanda hubung untuk memisahkan kata. Tautan ber-token seperti
`/i/a8f92k3d` tetap menampilkan nama penerima pada undangan.

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`, siap di-deploy ke Vercel.
`vercel.json` mengatur agar tautan undangan seperti `/i/token` dan `/:nama-tamu`
tetap membuka aplikasi React saat diakses langsung.

## Struktur data

- `src/lib/invitationService.ts` — pencarian nama penerima berdasarkan token
  (saat ini masih memakai daftar contoh).
- `src/lib/wishesService.ts` — akses baca/tambah ucapan ke Apps Script.
- `src/data/event.ts` — nilai acara statis.
- `src/lib/MusicContext.tsx` — mengatur pemutaran musik lokal setelah penerima
  menekan tombol **Buka Undangan**.

## Catatan desain

Identitas visual diterjemahkan dari undangan fisik PERMATA Gideon (krem/ivory,
navy, emas, dan garnet) ke dalam pengalaman digital yang berbeda dari undangan
cetak: layar pembuka gelap bermotif satu titik cahaya (melambangkan domba yang
dicari dan ditemukan dari Lukas 15:4–6), lalu beralih ke bagian hero yang
terang — merepresentasikan pencarian dan penemuan dalam tema "The Love That
Found Us".
