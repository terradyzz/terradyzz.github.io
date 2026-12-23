TERRA DYZZ WEBSITE — PANDUAN SINGKAT (VERSI 4)

PENTING: Jalankan melalui server lokal atau hosting statis (misalnya GitHub Pages). Karena website memakai JavaScript modules dan fetch() untuk membaca changelog .txt, membuka index.html langsung dengan file:// dapat membuat beberapa fitur tidak bekerja.

STRUKTUR DATA
- assets/data/addon-index.js: daftar berkas kelompok add-on yang dimuat website.
- assets/data/addons/*.js: konfigurasi satu atau beberapa add-on. Anda bebas mengelompokkan add-on di berkas mana pun. Setiap berkas mengekspor array (export default [...]).
- assets/changelogs/<id-add-on>/<versi>.txt: changelog teks biasa, opsional.
- assets/images/addons/: gambar sampul add-on.
- assets/data/news-data.js: daftar berita.
- assets/images/news/: gambar berita.

MENAMBAHKAN ADD-ON
1. Buat atau pilih berkas kelompok di assets/data/addons/.
2. Tambahkan objek add-on ke array export default di berkas tersebut.
3. Pastikan setiap add-on memiliki id unik.
4. Daftarkan berkas kelompok itu di assets/data/addon-index.js melalui import dan ...namaVariabel.
5. Detail add-on otomatis tersedia melalui tautan addon-detail.html?id=ID-ADDON.

PROPERTI ADD-ON
- id: ID unik, gunakan huruf kecil dan tanda hubung.
- name: nama add-on.
- category: kategori tampilan.
- status: opsional.
- cover: path gambar sampul; boleh string kosong jika belum ada.
- description: teks en dan id.
- versions: array versi, versi pertama menjadi pilihan awal.

PROPERTI VERSI
- version: nomor versi.
- date: tanggal rilis.
- changelog: path ke berkas .txt; properti ini opsional.
- downloads: array dengan urutan [nama, tipe, kompatibilitas, penyedia, URL]. Setiap item hanya memiliki satu URL. Gunakan URL lengkap https://.
Contoh: ["Behavior Pack", "BP", "1.17–1.21.2", "Google Drive", "https://..."]

FORMAT CHANGELOG
=== Added ===
Characters
• Nama karakter

Skills
• Nama kemampuan

=== Changed ===
Systems
• Keterangan perubahan

=== Fixed ===

=== Removed ===

Baris === Judul === menjadi judul tebal. Baris teks biasa setelah judul menjadi subjudul tebal-miring. Baris berawalan • menjadi poin daftar. Baris kosong memisahkan kelompok. Changelog tidak wajib; jika properti changelog tidak ada, website menampilkan keterangan bahwa changelog tidak tersedia.

GAMBAR SAMPUL
Taruh gambar di assets/images/addons/ lalu tulis path relatifnya pada properti cover, misalnya assets/images/addons/nama-addon.jpg. Ukuran landscape 16:9 disarankan.

MEDIA SOSIAL
Edit assets/data/social-links.js. Isi URL YouTube dan Instagram dengan tautan profil publik Anda. Ikon dikenali otomatis dari domain URL; URL kosong atau domain yang tidak didukung tidak ditampilkan. Ikon diambil dari CDN Simple Icons sehingga memerlukan koneksi internet.

BERITA
Edit assets/data/news-data.js. Tambahkan objek dengan id, date, title {en,id}, summary {en,id}, content {en,id}, dan cover (opsional). Isi berita dapat memakai paragraf teks biasa yang dipisahkan baris kosong. Taruh gambar berita di assets/images/news/.

BAHASA
Tombol bahasa menyimpan pilihan di localStorage browser. Isi deskripsi, judul berita, ringkasan, dan isi berita dapat disediakan dalam en dan id. Changelog menggunakan satu file teks bersama untuk kedua bahasa; tulis dalam bahasa pilihan Anda.

CONTOH DATA SAAT INI
Data BoBoiBoy Galaxy dan Example Utility Add-on adalah contoh konfigurasi. Tanggal, cover, dan URL unduhan perlu diganti. File changelog 2.0.0.txt juga merupakan contoh format yang diberikan untuk demonstrasi.
