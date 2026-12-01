<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Jelajahi sepatu, apparel, dan perlengkapan olahraga di Planet Shoes Purwokerto.">
  <title>Planet Shoes — Temukan langkahmu</title>
  <link rel="stylesheet" href="{{ asset('styles.css') }}">
  <script src="{{ asset('app.js') }}" defer></script>
</head>
<body id="beranda">
  <a class="skip" href="#produk">Lewati ke katalog</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="logo" href="#beranda" aria-label="Planet Shoes, beranda"><span>planet<span>shoes</span></span><img data-asset="7fe5b.png" alt=""></a>
      <details class="navigation" open>
        <summary>Menu</summary>
        <nav aria-label="Navigasi utama">
          <a href="#beranda" aria-current="page">Beranda</a><a href="#kategori">Kategori</a><a href="#brand">Brand</a><a href="#kegiatan">Kegiatan</a><a href="#tentang">Tentang Kami</a><a href="#cabang">Cabang</a>
        </nav>
      </details>
      <div class="header-actions">
        <span class="locale" aria-label="Bahasa Indonesia">ID</span>
        <button class="icon-button" id="open-search" type="button" aria-label="Cari produk"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button>
        <button class="icon-button" id="open-cart" type="button" aria-label="Buka keranjang"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l2 13H3L5 8Zm4 2V6a3 3 0 0 1 6 0v4"/></svg><span id="cart-count" class="count" aria-hidden="true">0</span></button>
      </div>
    </div>
  </header>
  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="wrap hero-copy"><p>BANYUMAS · PURWOKERTO</p><h1 id="hero-title">DUA CABANG.<br>SATU TUJUAN.</h1><p>Temukan sepatu untuk aktivitasmu.</p><a class="button dark" href="#cabang">Lihat cabang</a></div>
      <img data-asset="450ce.png" alt="" fetchpriority="high">
      <a class="hero-link" href="#cabang" aria-label="Lihat cabang Planet Shoes"></a>
    </section>
    <section id="brand" class="wrap brands" aria-labelledby="brand-title">
      <div class="section-title"><h2 id="brand-title">BELANJA BERDASARKAN BRAND</h2><p>Pilihan dari 49 brand dalam daftar koleksi</p></div>
      <div class="brand-list" id="brand-list" aria-label="Pilih brand"></div>
    </section>
    <section id="produk" class="wrap products" aria-labelledby="product-title">
      <div class="section-title"><p class="eyebrow">PILIHAN PLANET SHOES</p><h2 id="product-title">Temukan langkahmu.</h2></div>
      <div class="catalog-toolbar">
        <div class="filters" id="filters" aria-label="Filter kategori"></div>
        <label class="sort"><span class="sr-only">Urutkan produk</span><select id="sort"><option value="featured">Pilihan kami</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label>
      </div>
      <div id="active-filter" class="active-filter" hidden><span id="filter-text"></span><button id="clear-filter" type="button">Hapus filter</button></div>
      <div id="product-grid" class="product-grid"></div>
      <div id="product-empty" class="empty" hidden><p>Belum ada produk yang cocok.</p><button type="button" class="button" id="reset-products">Lihat semua produk</button></div>
    </section>
    <section id="kategori" class="wrap categories" aria-labelledby="category-title">
      <div class="section-title"><h2 id="category-title">BELANJA BERDASARKAN KATEGORI</h2><p>23 kategori untuk olahraga dan aktivitas sehari-hari</p></div>
      <div class="category-grid" id="category-grid"></div><h3>Kategori lainnya</h3><div class="category-links" id="category-links"></div>
    </section>
    <section id="kegiatan" class="wrap community" aria-labelledby="community-title">
      <div class="community-copy"><p class="eyebrow">PLANET SHOES COMMUNITY</p><h2 id="community-title">GOOD SHOES.<br>GREAT COMPANY.</h2><p>Ketemu teman baru. Temukan ritme baru.<br>Kenali event dan aktivitas Planet Shoes.</p><a class="button" href="#run-club">Lihat Event</a></div>
      <article class="run-club" id="run-club" tabindex="-1"><img data-asset="aed68.png" alt="" loading="lazy"><div class="poster"><div class="poster-heading"><p>COMMUNITY SESSION / CONCEPT EVENT</p><span class="logo" aria-hidden="true"><span>planet<span>shoes</span></span><img data-asset="7fe5b.png" alt="" loading="lazy"></span></div><h3>THE BLACK<br>RUN CLUB</h3><div class="event-meta"><span>5K SOCIAL RUN</span><span>Segera hadir</span></div></div></article>
    </section>
    <section class="wrap assistant-slot" aria-label="Tanya AI"><div class="assistant-panel"><div><h2><span aria-hidden="true">✦</span> Tanya AI <small>Beta</small></h2><p>Temukan produk yang kamu cari.</p></div><form id="quick-search"><label class="sr-only" for="quick-query">Cari berdasarkan nama, brand, atau kategori</label><input id="quick-query" type="search" required placeholder="Cari produk, brand, atau kategori"><button type="submit" aria-label="Cari di katalog">➤</button></form></div></section>
    <section class="wrap about" id="tentang"><div><p class="eyebrow">PROFIL TOKO</p><h2>Kenali<br>Planet Shoes.</h2></div><div><p>Planet Shoes menyediakan pilihan sepatu, apparel, dan perlengkapan olahraga dari beragam brand. Temukan kategori untuk kebutuhan olahraga dan aktivitas sehari-hari.</p><a href="#cabang">Kenali Planet Shoes</a></div></section>
    <section class="contact" id="bantuan"><div class="wrap contact-inner"><div><h2>Ada yang bisa kami bantu?</h2><p>Pertanyaan, masukan, atau pengaduan. Kami siap mendengarkan.</p></div><a class="button dark" href="https://www.instagram.com/planetshoespurwokerto/">Hubungi Kami</a></div></section>
  </main>
  <footer id="cabang" class="site-footer"><div class="wrap"><div class="footer-grid"><div><a class="logo" href="#beranda" aria-label="Planet Shoes, beranda"><span>planet<span>shoes</span></span><img data-asset="7fe5b.png" alt="" loading="lazy"></a><a class="store-map" href="https://www.google.com/maps/search/Planet+Shoes+Purwokerto"><span>Lihat cabang di peta</span><img data-asset="7437a.png" alt="" loading="lazy"></a><p>Pilihan sepatu, apparel, dan perlengkapan olahraga dari beragam brand untuk olahraga dan aktivitas sehari-hari.</p><p class="footer-summary">49 brand · 23 kategori</p></div><div><h2>Planet Shoes</h2><a href="#tentang">Tentang Kami</a><a href="#produk">Semua Produk</a><a href="#brand">Daftar Brand</a><a href="#kegiatan">Planet Shoes Community</a></div><div><h2>Kategori</h2><a href="#produk" data-category="Sepak Bola">Sepatu Bola</a><a href="#produk" data-category="Running">Sepatu Running</a><a href="#produk" data-category="Lifestyle">Sepatu Lifestyle</a><a href="#produk" data-category="Futsal">Sepatu Futsal</a><a href="#produk" data-category="Aksesoris">Aksesoris</a><a href="#kategori">Semua Kategori</a></div><div><h2>Bantuan</h2><a href="#bantuan">Hubungi Kami</a><a href="#bantuan">Pengaduan</a><a href="#bantuan">Panduan Ukuran</a><button id="footer-cart" type="button">Pesanan Saya</button></div></div><p class="copyright">© 2026 Planet Shoes.</p></div></footer>
  <dialog id="search-dialog" aria-labelledby="search-title"><div class="dialog-head"><h2 id="search-title">Cari produk</h2><form method="dialog"><button class="icon-button" aria-label="Tutup pencarian">×</button></form></div><form id="search-form" class="search-form"><label class="sr-only" for="query">Nama, kategori, atau brand</label><input id="query" type="search" placeholder="Nama, kategori, atau brand" required autofocus><button type="submit" class="button">Cari</button></form></dialog>
  <dialog id="cart-dialog" aria-labelledby="cart-title"><div class="dialog-head"><h2 id="cart-title">Keranjang</h2><form method="dialog"><button class="icon-button" aria-label="Tutup keranjang">×</button></form></div><div id="cart-items"></div><p id="cart-total"></p></dialog>
  <dialog id="product-dialog" aria-labelledby="detail-title"><div class="dialog-head"><h2 id="detail-title"></h2><form method="dialog"><button class="icon-button" aria-label="Tutup detail produk">×</button></form></div><div id="product-detail"></div></dialog>
  <p class="toast" id="toast" role="status" hidden></p>
</body>
</html>
