# planet_shoes

Beranda Planet Shoes menggunakan Laravel 12 dan Blade. PHP 8.2 atau versi yang lebih baru serta Composer diperlukan. Frontend memakai CSS dan JavaScript statis.

```powershell
composer install
Copy-Item .env.example .env
php artisan key:generate
php artisan serve
```

Buka `http://127.0.0.1:8000`. Instalasi beranda ini dapat berjalan tanpa menyiapkan database atau menjalankan npm.

Katalog menggunakan data contoh dari Figma. Pencarian, filter, pengurutan, detail produk, dan keranjang berjalan di browser. Keranjang disimpan di `localStorage`. Area Tanya AI masih menggunakan pencarian katalog. Pembayaran dan layanan AI belum terhubung.

Aset ekspor Figma masih perlu ditambahkan. Simpan file dengan nama yang tercantum pada `data-asset` di `resources/views/home.blade.php` dan pada data katalog di `public/app.js` ke folder `public/assets/`, lalu daftarkan nama filenya di `availableAssets`. Selama file belum didaftarkan, beranda menampilkan versi teks dan layout dasar.
