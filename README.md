# Natal PERMATA Gideon 2026 — Undangan Digital

Website undangan digital untuk acara **Natal PERMATA Gideon 2026** dengan tema
**The Love That Found Us**.

## Status pengerjaan

Ini adalah **Tahap 1 — Desain & Website Public**, sesuai urutan pengerjaan yang
diminta: website undangan publik dikerjakan dan dirampungkan dahulu dengan data
contoh (mock), sebelum backend Supabase (Tahap 2) dan dashboard admin (Tahap 3)
dipasang.

- Website public: **selesai**, dapat dijalankan penuh dengan data contoh.
- Lihat `src/lib/invitationService.ts` dan `src/data/mockInvitations.ts` —
  keduanya dirancang agar tinggal diarahkan ke Supabase tanpa mengubah
  komponen React mana pun.
- Dashboard admin: belum dibuat pada iterasi ini (menyusul Tahap 3).

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Logo, musik, dan foto galeri

- Logo PERMATA dan GBKP serta foto Pdt. Eliya disimpan secara lokal di `public/assets/`.
- Musik latar menggunakan `public/assets/the_mountain-christmas-637784.mp3` dan mulai diputar setelah tombol **Buka Undangan** ditekan.
- Efek salju berjalan halus setelah undangan dibuka dan mengikuti pengaturan reduced motion perangkat.
- Alamat acara ditampilkan sebagai `Sempakata, Kec. Medan Selayang, Kota Medan, Sumatera Utara 20133, Indonesia`.
- Letakkan foto acara di `public/gallery/`, lalu daftarkan masing-masing foto di array `GALLERY_PHOTOS` pada `src/data/gallery.ts` dengan path `/gallery/nama-foto.jpg` dan teks alt. Galeri tidak mengambil foto dari Unsplash atau sumber eksternal.
- Contoh entri: `{ id: "foto-1", src: "/gallery/foto-1.jpg", alt: "Momen kebersamaan" }`.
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
Gunakan tanda hubung untuk memisahkan kata. Untuk RSVP, gunakan tautan personal
ber-token seperti `/i/a8f92k3d`.

## Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`, siap di-deploy ke Vercel.
`vercel.json` mengatur agar tautan undangan seperti `/i/token` dan `/:nama-tamu`
tetap membuka aplikasi React saat diakses langsung.

## Struktur yang disiapkan untuk Tahap 2 (Supabase)

- `src/lib/invitationService.ts` — satu-satunya tempat pemanggilan data
  undangan & RSVP. Gantikan isi fungsinya dengan pemanggilan Supabase
  (disarankan melalui Edge Function/RPC agar token dicari dengan aman tanpa
  mengekspos seluruh tabel `invitations` ke publik).
- `src/data/event.ts` — nilai acara statis; pada Tahap 2 pindahkan ke tabel
  `event_settings` agar dapat diubah dari dashboard admin tanpa redeploy.
- `src/lib/MusicContext.tsx` — mengatur pemutaran musik lokal setelah penerima
  menekan tombol **Buka Undangan**.

## Catatan desain

Identitas visual diterjemahkan dari undangan fisik PERMATA Gideon (krem/ivory,
navy, emas, dan garnet) ke dalam pengalaman digital yang berbeda dari undangan
cetak: layar pembuka gelap bermotif satu titik cahaya (melambangkan domba yang
dicari dan ditemukan dari Lukas 15:4–6), lalu beralih ke bagian hero yang
terang — merepresentasikan pencarian dan penemuan dalam tema "The Love That
Found Us".
