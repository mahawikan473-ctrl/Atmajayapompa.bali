# Website Jasa Servis Pompa Air Bali

## Struktur folder
```
website-pompa-air/
├── index.html                  isi halaman
├── style.css                   warna dan tata letak
├── script.js                   nama usaha, area, menu, galeri
├── README.md
└── assets/
    ├── pompa-new-shimizu.jpg   foto pompa New Shimizu
    └── pompa-wasser.jpg        foto pompa Wasser (juga dipakai di hero)
```

## Menjalankan
1. Ekstrak file zip.
2. Klik dua kali `index.html`.

Pilihan lain lewat server lokal: jalankan `python -m http.server 8000` di folder ini, lalu buka `http://localhost:8000`.

## Mengedit
| Yang diubah | Tempatnya |
|---|---|
| Nama usaha dan area layanan | bagian atas `script.js` |
| Judul, deskripsi, teks layanan | `index.html` |
| Warna | `:root` di bagian atas `style.css` |
| Foto | ganti file di `assets/` dengan nama yang sama |
| Nomor WhatsApp | cari `6285237868141` dan `852-3786-8141` di `index.html`, ganti semuanya |

Jika nama usaha atau area berubah, ubah juga di `index.html` agar tetap benar saat JavaScript tidak aktif.

## Online
Unggah seluruh isi folder ke hosting statis seperti Netlify, Cloudflare Pages, atau GitHub Pages.

## Agar muncul di Google
1. Pasang di hosting dengan domain sendiri.
2. Aktifkan baris `canonical` di `index.html` dan isi domain Anda.
3. Daftarkan domain di Google Search Console, lalu minta pengindeksan halaman utama.
4. Buat Profil Bisnis Google (Google Maps): nama, nomor yang sama, area layanan Denpasar, kategori yang sesuai, dan foto asli. Isi alamat website.
5. Minta pelanggan asli memberi ulasan. Jangan membuat ulasan sendiri.
6. Tambahkan foto pekerjaan baru secara berkala.
