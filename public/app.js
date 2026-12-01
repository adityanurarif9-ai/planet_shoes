// List local Figma exports here as they are added to the assets directory.
const availableAssets = new Set([]);
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const brands = [
  ['Specs', '7822a.png'], ['Ortuseight', 'f6791.png'], ['Mills', '14eb3.png'],
  ['Nike', 'a645c.png'], ['Adidas', '13a64.png'], ['Puma', '9b648.png'],
];
const categories = [
  ['Sepatu Voli', 'Voli', 'b6d0c.png'], ['Sandal', 'Sandal', 'ad88b.png'],
  ['Jersey', 'Jersey', 'd0c84.png'], ['Sepatu Running', 'Running', '4c8d8.png'],
  ['Sepatu Futsal', 'Futsal', '0843f.png'], ['Sepatu Bola', 'Sepak Bola', '32224.png'],
  ['Sepatu Lifestyle', 'Lifestyle', 'a8578.png'], ['Sepatu Basket', 'Basket', 'b5415.png'],
  ['Aksesoris', 'Aksesoris', 'c32c4.png'],
];
const otherCategories = [
  'T-Shirt', 'Tas', 'Sepatu Trail Run', 'Sepatu Tennis', 'Sepatu Spike', 'Sepatu Padel',
  'Sepatu Minisoccer', 'Sepatu Hyrox', 'Sepatu Badminton', 'Sarung Tangan', 'Jaket', 'Celana', 'Bola', 'Kaos Kaki',
];
const tabs = ['Semua Produk', 'Lifestyle', 'Running', 'Aksesoris', 'Sepak Bola', 'Futsal', 'Mini Soccer', 'Voli', 'Basket'];
const morelia = { name: 'Morelia Neo IV Beta', brand: 'Mizuno', category: 'Sepak Bola', image: 'e7be9.png', price: 1610000, oldPrice: 2300000, discount: '−30%', swatches: ['#171717', '#f1f1f1', '#30a854', '#e62e2e', '#1a32da'] };
const zen = { name: 'KANKY Zen', brand: 'Kanky', category: 'Running', image: 'd0b11.png', price: 288800, oldPrice: 368800, discount: '−22%', swatches: ['#171717', '#f1f1f1', '#263cb6'] };
const products = [
  { ...morelia, id: 'morelia' }, { ...zen, id: 'zen' },
  { id: 'kogyuku', name: 'KANKY Story Kogyuku All Black', brand: 'Kanky', category: 'Lifestyle', image: '987f9.png', price: 238800, oldPrice: 345800, soldOut: true, swatches: ['#171717', '#f1f1f1', '#263cb6'] },
  { id: 'spark', name: 'Spark FB Ball', brand: 'Ortuseight', category: 'Aksesoris', image: 'da880.png', price: 159200, oldPrice: 199000, discount: '−20%', swatches: ['#171717', '#f1f1f1', '#263cb6'] },
];
const featuredRows = [products[0], products[1], products[2], products[3], products[0], products[1], products[0], products[1]];

const byId = (id) => document.getElementById(id);
const filters = byId('filters');
const productGrid = byId('product-grid');
const searchDialog = byId('search-dialog');
const cartDialog = byId('cart-dialog');
const productDialog = byId('product-dialog');
const sort = byId('sort');
const cartStorageKey = 'planet-shoes:cart';
const state = { category: '', brand: '', query: '', cart: readCart() };

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartStorageKey) || '{}');
    return Object.fromEntries(products.filter(({ id, soldOut }) => !soldOut && Number.isSafeInteger(saved[id]) && saved[id] > 0).map(({ id }) => [id, saved[id]]));
  } catch {
    return {};
  }
}

function updateCart(id, amount) {
  const quantity = (state.cart[id] || 0) + amount;
  if (quantity > 0) state.cart[id] = quantity;
  else delete state.cart[id];
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(state.cart));
  } catch {
    // The cart remains available for the current page when storage is restricted.
  }
  renderCart();
}

function mountImage(container, filename) {
  if (!availableAssets.has(filename)) return;
  const image = document.createElement('img');
  image.src = `./assets/${filename}`;
  image.alt = '';
  image.loading = 'lazy';
  container.append(image);
}

document.addEventListener('load', (event) => {
  if (event.target instanceof HTMLImageElement) event.target.classList.add('is-loaded');
}, true);
for (const image of document.images) {
  if (availableAssets.has(image.dataset.asset)) image.src = `./assets/${image.dataset.asset}`;
  if (image.complete && image.naturalWidth) image.classList.add('is-loaded');
}

for (const [name, file] of brands) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.brand = name;
  button.setAttribute('aria-pressed', 'false');
  const label = document.createElement('span');
  label.textContent = name;
  button.append(label);
  mountImage(button, file);
  button.addEventListener('click', () => {
    const brand = state.brand === name ? '' : name;
    setFilters({ brand });
  });
  byId('brand-list').append(button);
}

for (const [label, value, file] of categories) {
  const link = document.createElement('a');
  link.href = '#produk';
  link.dataset.category = value;
  const tile = document.createElement('div');
  tile.className = 'category-image';
  tile.setAttribute('aria-hidden', 'true');
  tile.textContent = label;
  mountImage(tile, file);
  const caption = document.createElement('span');
  caption.textContent = label;
  link.append(tile, caption);
  byId('category-grid').append(link);
}

for (const label of otherCategories) {
  const link = document.createElement('a');
  link.href = '#produk';
  link.dataset.category = label === 'Sepatu Minisoccer' ? 'Mini Soccer' : label;
  link.textContent = label;
  byId('category-links').append(link);
}

for (const [index, label] of tabs.entries()) {
  const button = document.createElement('button');
  const category = index === 0 ? '' : label;
  button.type = 'button';
  button.dataset.filter = category;
  button.textContent = label;
  button.addEventListener('click', () => setFilters({ category, brand: state.brand, query: state.query }, false));
  filters.append(button);
}

document.addEventListener('click', (event) => {
  const categoryLink = event.target.closest('a[data-category]');
  if (!categoryLink) return;
  event.preventDefault();
  setFilters({ category: categoryLink.dataset.category });
});

function setFilters({ category = '', brand = '', query = '' } = {}, scroll = true) {
  Object.assign(state, { category, brand, query });
  renderProducts();
  if (scroll) byId('produk').scrollIntoView({ block: 'start' });
}

function renderProducts() {
  const { category, brand, query } = state;
  const queryWords = query.toLocaleLowerCase('id').split(/\s+/).filter(Boolean);
  let items = category || brand || query || sort.value !== 'featured' ? products.filter((product) => {
    const keywords = `${product.name} ${product.brand} ${product.category} ${product.id === 'spark' ? 'bola' : 'sepatu'}`.toLocaleLowerCase('id');
    return (!category || product.category === category || (category === 'Bola' && product.id === 'spark'))
      && (!brand || product.brand === brand) && queryWords.every((word) => keywords.includes(word));
  }) : featuredRows;
  if (sort.value === 'low') items = items.toSorted((first, second) => first.price - second.price);
  if (sort.value === 'high') items = items.toSorted((first, second) => second.price - first.price);

  for (const button of filters.children) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  for (const button of byId('brand-list').children) button.setAttribute('aria-pressed', String(button.dataset.brand === brand));
  byId('active-filter').hidden = !category && !brand && !query;
  byId('filter-text').textContent = [category, brand, query && `Pencarian “${query}”`].filter(Boolean).join(' · ');
  byId('product-empty').hidden = items.length > 0;
  productGrid.replaceChildren(...items.map(createProduct));
}

function createProduct(product) {
  const card = document.createElement('article');
  card.className = `product-card${product.soldOut ? ' sold-out' : ''}`;
  const swatches = product.swatches.map((color) => `<span style="--swatch:${color}"></span>`).join('');
  card.innerHTML = `<div class="product-media">
      ${product.soldOut ? '<span class="stock">STOK<br>HABIS</span>' : `<span class="discount">${product.discount}</span>`}
      <button type="button" class="product-open" data-action="detail" aria-label="Detail ${product.name}">+</button></div>
    <div class="product-body"><div class="product-meta"><p>${product.brand} · ${product.category}</p><div class="swatches" aria-hidden="true">${swatches}</div></div>
      <h3>${product.name}</h3><p class="prices"><del>${rupiah.format(product.oldPrice)}</del><strong>${rupiah.format(product.price)}</strong></p>
      <div class="product-actions"><button class="button" type="button" data-action="add" ${product.soldOut ? 'disabled' : ''}>＋ Tambah Keranjang</button><button class="button dark" type="button" data-action="buy" ${product.soldOut ? 'disabled' : ''}>Beli Sekarang</button></div></div>`;
  mountImage(card.querySelector('.product-media'), product.image);
  card.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'detail') openProduct(product);
    if (action === 'add') addProduct(product);
    if (action === 'buy') {
      updateCart(product.id, 1);
      cartDialog.showModal();
    }
  });
  return card;
}

function addProduct(product) {
  updateCart(product.id, 1);
  const toast = byId('toast');
  toast.textContent = `${product.name} masuk keranjang.`;
  toast.hidden = false;
  clearTimeout(addProduct.hideToast);
  addProduct.hideToast = setTimeout(() => { toast.hidden = true; }, 2800);
}

function openProduct(product) {
  byId('detail-title').textContent = product.name;
  byId('product-detail').innerHTML = `<div class="detail-image"></div><p>${product.brand} · ${product.category}</p><p><del>${rupiah.format(product.oldPrice)}</del> <strong>${rupiah.format(product.price)}</strong></p><button type="button" class="button" ${product.soldOut ? 'disabled' : ''}>${product.soldOut ? 'Stok habis' : 'Tambah Keranjang'}</button>`;
  mountImage(byId('product-detail').querySelector('.detail-image'), product.image);
  byId('product-detail').querySelector('button').onclick = () => {
    productDialog.close();
    addProduct(product);
  };
  productDialog.showModal();
}

function renderCart() {
  const cartItems = products.filter(({ id }) => state.cart[id]);
  const quantity = cartItems.reduce((total, { id }) => total + state.cart[id], 0);
  const total = cartItems.reduce((sum, { id, price }) => sum + price * state.cart[id], 0);
  byId('cart-count').textContent = quantity;
  byId('open-cart').setAttribute('aria-label', `Buka keranjang, ${quantity} produk`);
  byId('cart-items').innerHTML = cartItems.length ? cartItems.map(({ id, name, price }) => `<div class="cart-row"><div><strong>${name}</strong><p>${rupiah.format(price)}</p></div><div class="quantity"><button class="icon-button" type="button" data-id="${id}" data-amount="-1" aria-label="Kurangi ${name}">−</button><span>${state.cart[id]}</span><button class="icon-button" type="button" data-id="${id}" data-amount="1" aria-label="Tambah ${name}">+</button></div></div>`).join('') : '<p>Keranjangmu masih kosong.</p>';
  byId('cart-total').textContent = quantity ? `Total ${rupiah.format(total)}` : '';
}

byId('cart-items').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  const { id, amount } = button.dataset;
  updateCart(id, Number(amount));
  (byId('cart-items').querySelector(`[data-id="${id}"][data-amount="${amount}"]`) || cartDialog.querySelector('button')).focus();
});

for (const [form, input] of [['search-form', 'query'], ['quick-search', 'quick-query']]) {
  byId(form).addEventListener('submit', (event) => {
    event.preventDefault();
    const query = byId(input).value.trim();
    if (!query) return;
    if (searchDialog.open) searchDialog.close();
    setFilters({ query });
  });
}

byId('open-search').addEventListener('click', () => {
  byId('query').value = state.query;
  searchDialog.showModal();
});
byId('open-cart').addEventListener('click', () => cartDialog.showModal());
byId('footer-cart').addEventListener('click', () => cartDialog.showModal());
byId('clear-filter').addEventListener('click', () => setFilters({}, false));
byId('reset-products').addEventListener('click', () => setFilters());
sort.addEventListener('change', renderProducts);

const navigation = document.querySelector('.navigation');
const narrow = matchMedia('(max-width: 940px)');
const syncNavigation = () => { navigation.open = !narrow.matches; };
syncNavigation();
narrow.addEventListener('change', syncNavigation);
navigation.addEventListener('click', (event) => {
  if (narrow.matches && event.target.closest('a')) navigation.open = false;
});

renderProducts();
renderCart();
