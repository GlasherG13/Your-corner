# A Little Corner for Vaa

Sebuah tempat singgah kecil untuk Dwiva, dari Glasher & Cherry.

## Buka langsung

Ekstrak seluruh ZIP, lalu buka `index.html` di browser modern. Pertahankan folder `assets` dan berkas lainnya di tempat yang sama. Situs ini bisa berjalan tanpa instalasi, akun, API, atau koneksi internet. Jika browser ponsel membatasi berkas lokal, gunakan versi HTTP atau GitHub Pages.

Untuk pratinjau lewat HTTP, jalankan `python -m http.server 8000 --bind 127.0.0.1` dari folder hasil ekstraksi yang berisi `index.html` jika Python 3 tersedia. Buka [pratinjau lokal](http://127.0.0.1:8000/).

## Pasang di GitHub Pages

Ingat bahwa siapa pun yang punya akses ke situs bisa membaca nama dan pesannya, termasuk rahasia biner. GitHub Pages umumnya tayang di internet publik. Gunakan salinan lokal bila ingin tetap personal.

1. Buat repositori GitHub tersendiri, misalnya `a-little-corner-for-vaa`. Di GitHub Free, gunakan repositori publik untuk Pages.
2. Unggah seluruh isi folder hasil ekstraksi ke cabang `main`. Pastikan `index.html` ada di tingkat teratas, sejajar dengan folder `assets`. Simpan perubahan dengan commit.
3. Di repositori, buka **Settings → Pages → Build and deployment**.
4. Pilih **Deploy from a branch**, cabang **main**, dan folder **/ (root)**. Klik **Save**.
5. Tunggu proses deployment selesai, lalu buka tautan yang ditampilkan di **Settings → Pages**. Cek gambar, suara, dan timer sebelum membagikannya.

Panduan resmi tersedia di [GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Isi dan pengaturan

- `index.html` memuat sambutan, navigasi, dan surat penutup.
- `messages.js` memuat koleksi pujian, respons suasana hati, doa, dan pesan bintang. Pesan harian berganti berdasarkan tanggal lokal perangkat.
- `app.js` menangani dialog, animasi, musik dari Web Audio, dan interaksi. Musik selalu diawali dalam keadaan mati.
- `timer.js` mengatur sesi fokus 10 atau 25 menit dengan pilihan rehat 5 menit. Saat tab ditutup, pengingat baru terlihat ketika situs dibuka kembali. Tidak ada notifikasi sistem.
- `style.css` mengatur tampilan responsif, tema, dan pengurangan gerakan sesuai preferensi perangkat.
- `assets` berisi ilustrasi WebP dan font lokal Fraunces serta Nunito beserta lisensi SIL Open Font License.

Aplikasi hanya menggunakan localStorage untuk tema (`vaa:theme`) dan sesi belajar (`vaa:timer`). Penyimpanan bisa dibatasi browser, khususnya saat memakai file lokal. Situs tetap berjalan selama halaman terbuka. Tidak ada pencatatan suasana hati, permintaan ke layanan pelacakan, formulir data pribadi, ataupun analitik yang ditambahkan aplikasi.

## Pemeriksaan setelah mengubah situs

Coba kedua tema dan musik. Periksa semua pilihan suasana hati, pergantian pesan, empat gigitan wafer, tujuh bintang, dan amplop di atas surat. Uji mulai, jeda, muat ulang, lanjutkan, reset, serta akhir sesi fokus dan rehat. Pastikan menu ponsel, Tab, Escape, dan fokus keyboard tetap berfungsi.
