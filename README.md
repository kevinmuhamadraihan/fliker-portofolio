# FLIKER, The Solid Team

Website portofolio tim. Together We Rise, Together We Shine.

Fatih, LuthfI, KEvin, Rega.

## Membuka

Klik dua kali `index.html`, atau pakai Live Server di VS Code. Tidak perlu memasang apa pun. Internet hanya dipakai untuk memuat font.

## Mengganti isi

Hampir semua isi ada di `js/1-data.js`:

- `KONTAK`: email, Instagram, LinkedIn, dan GitHub tim. Email ditulis biasa, sisanya link lengkap.
- `FOTO_BERSAMA`: misalnya `'img/bersama.jpg'`. Kosong berarti ilustrasi.
- `TIM`: nama, peran, deskripsi, keahlian, foto, dan link tiap anggota. Link `null` tidak ditampilkan, link `''` tampil sebagai "menyusul".
- `ARTI`: huruf, kata, dan arti nama FLIKER.
- `SKILL` dan `CUPLIKAN`: tombol di Our skills dan kode yang muncul saat ditekan.
- `PROYEK`: daftar proyek. `jenis` berisi `Kolaborasi` atau `Individu`, `oleh` berisi nama anggota. Screenshot ditulis di `img`, misalnya `[['img/foto.jpg','keterangan']]`. Video ditulis di `video`, contohnya ada di Robot ekspresif.

Tagline, teks About us, dan judul halaman ada di `index.html`.

## Isi folder

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `css/style.css` | Semua tampilan |
| `js/1-data.js` | Data tim dan proyek |
| `js/2-gerak.js` | Film pembuka, transisi antarbagian, warna aksen |
| `js/3-isi-halaman.js` | Menyusun data jadi tampilan, menu proyek, formulir |
| `js/4-animasi-anggota.js` | Animasi khusus tiap anggota |
| `js/5-interaksi.js` | Menu burger, terminal, penutup laptop, outro, logo partikel, keahlian |
| `js/6-efek.js` | Percikan kursor, tipografi berjalan, panel anggota |
| `js/7-keyboard-3d.js` | Keyboard 3D dan kamera film pembuka |
| `js/8-video.js` | Permainan Basmi bug, teks yang menyala saat digulir, dan pemutar video proyek |
| `js/three.min.js` | Pustaka Three.js r128 |
| `img/` | Screenshot dan sampul video |
| `video/` | Video robot dan drone, `-klip` untuk cuplikan di kartu |

Urutan file JavaScript di `index.html` jangan diubah, karena file belakang memakai isi file depan.
