const defaultProductImage = 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80';

const categoryFallbackImages = {
  footwear: [
    'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1528701800489-20ead18b4e1b?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80'
  ],
  bags: [
    'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1520975918058-5b1b0f8b2b1a?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80'
  ],
  audio: [
    'https://images.unsplash.com/photo-1518449031584-1b98d99be02f?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1585386959984-a4155228a6b1?auto=format&fit=crop&w=1000&q=80'
  ],
  home: [
    'https://images.unsplash.com/photo-1542293787938-c9e299b8808d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1510626176961-4bcbdc3c16dc?auto=format&fit=crop&w=1000&q=80'
  ]
};

function getProductImage(product) {
  if (product.image) return product.image;
  const pool = categoryFallbackImages[product.category] || [defaultProductImage];
  return pool[product.id % pool.length];
}

const products = [
  {
    id: 1,
    name: 'Classic Sneakers',
    price: 79.99,
    description: 'Comfortable sneakers for everyday wear. Built with breathable mesh and a cushioned midsole to keep your feet supported during long walks or city commutes. The rubber outsole provides reliable traction on wet and dry surfaces.',
    image: 'https://images.unsplash.com/photo-1528701800489-20ead18b4e1b?auto=format&fit=crop&w=1000&q=80',
    category: 'footwear',
    tags: ['shoes','sneakers','casual']
  },
  {
    id: 2,
    name: 'Trail Runner X',
    price: 129.95,
    description: 'Lightweight trail running shoes with reinforced toe protection and responsive cushioning. Engineered for mixed terrain, the shoe features an adaptive lacing system and moisture-wicking lining for all-day comfort on the trail.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
    category: 'footwear',
    tags: ['running','trail','outdoor']
  },
  {
    id: 3,
    name: 'Everyday Loafers',
    price: 99.5,
    description: 'Hand-finished loafers crafted from premium full-grain leather. The cushioned insole and soft lining break in quickly while retaining a polished silhouette appropriate for both office and casual wear.',
    image: 'https://images.unsplash.com/photo-1528701800488-6b7c3d9e3c9a?auto=format&fit=crop&w=1000&q=80',
    category: 'footwear',
    tags: ['loafers','leather','dress']
  },
  {
    id: 4,
    name: 'Heritage Leather Backpack',
    price: 189.0,
    description: 'A roomy leather backpack built to age beautifully. Multiple compartments keep a laptop, documents, and daily essentials organized. The shoulder straps are padded for comfort during daily commutes and travel.',
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1000&q=80',
    category: 'bags',
    tags: ['bag','backpack','leather']
  },
  {
    id: 5,
    name: 'Compact Crossbody',
    price: 69.99,
    description: 'Stylish compact crossbody that balances form and function. The adjustable strap and multiple pockets allow secure storage of phone, keys, and cards while keeping your hands free.',
    image: 'https://images.unsplash.com/photo-1520975918058-5b1b0f8b2b1a?auto=format&fit=crop&w=1000&q=80',
    category: 'bags',
    tags: ['crossbody','compact','everyday']
  },
  {
    id: 6,
    name: 'Weekender Duffel',
    price: 139.0,
    description: 'Durable weekend duffel with reinforced seams and a water-resistant finish. Spacious interior with a separate shoe compartment and easy-access exterior pocket for travel essentials.',
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80',
    category: 'bags',
    tags: ['duffel','travel','weekender']
  },
  {
    id: 7,
    name: 'Aurum Wireless Headphones',
    price: 249.99,
    description: 'Premium over-ear wireless headphones with hybrid active noise cancellation. The extended battery life supports up to 40 hours of playback, and the high-fidelity drivers deliver a balanced, immersive soundstage for music and podcasts.',
    image: 'https://images.unsplash.com/photo-1518449031584-1b98d99be02f?auto=format&fit=crop&w=1000&q=80',
    category: 'audio',
    tags: ['headphones','wireless','ANC']
  },
  {
    id: 8,
    name: 'Pocket Bluetooth Speaker',
    price: 59.99,
    description: 'Rugged pocket-sized Bluetooth speaker with surprisingly big sound and up to 12 hours of battery life. IP67-rated for water and dust resistance, it’s ideal for outdoor adventures and poolside parties.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
    category: 'audio',
    tags: ['speaker','bluetooth','portable']
  },
  {
    id: 9,
    name: 'Studio Monitor Earbuds',
    price: 149.0,
    description: 'In-ear monitors tuned for studio-grade clarity. Includes multiple tip sizes for a secure fit and an inline microphone for calls. Designed for critical listening and on-the-go mixing.',
    image: 'https://images.unsplash.com/photo-1585386959984-a4155228a6b1?auto=format&fit=crop&w=1000&q=80',
    category: 'audio',
    tags: ['earbuds','monitor','studio']
  },
  {
    id: 10,
    name: 'Home Comfort Blanket',
    price: 49.5,
    description: 'Luxuriously soft throw blanket made from a breathable microfibre blend. Perfect for cozy evenings, it is machine-washable and resists pilling to maintain a fresh look season after season.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
    category: 'home',
    tags: ['blanket','home','comfort']
  }
];

const cart = new Map();
const wishlist = new Set();
let filteredProducts = [...products];
let activeChip = 'all';
let sortValue = 'featured';
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');
const quickFilters = document.getElementById('quick-filters');
const toast = document.getElementById('toast');
const productModal = document.getElementById('product-modal');
const closeProductModal = document.getElementById('close-product-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalPrice = document.getElementById('modal-price');
const modalAdd = document.getElementById('modal-add');
const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const wishlistCount = document.getElementById('wishlist-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartButton = document.getElementById('cart-button');
const closeCart = document.getElementById('close-cart');
const checkoutButton = document.getElementById('checkout-button');

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card" onclick="openProductModal(${product.id})">
      <span class="product-badge">Top Deal</span>
      <img src="${getProductImage(product)}" alt="${product.name}" onerror="this.src='${defaultProductImage}'" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="rating-pill">★ 4.5</span>
        <span class="delivery-pill">Free delivery</span>
      </div>
      <div class="product-actions">
        <span class="price">${formatPrice(product.price)}</span>
        <button class="button primary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to cart</button>
      </div>
      <button class="chip" onclick="event.stopPropagation(); toggleWishlist(${product.id})">${wishlist.has(product.id) ? '♥ Saved' : '♡ Save'} </button>
    </article>
  `).join('');
}

function updateCartCount() {
  const count = Array.from(cart.values()).reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
}

function updateWishlistCount() {
  wishlistCount.textContent = wishlist.size;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('hidden');
  }, 1800);
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  if (cart.has(productId)) {
    cart.get(productId).quantity += 1;
  } else {
    cart.set(productId, { ...product, quantity: 1 });
  }
  updateCartCount();
  renderCartItems();
  openCart();
  saveCartToStorage();
  showToast(`${product.name} added to cart`);
}

function renderCartItems() {
  if (cart.size === 0) {
    cartItems.innerHTML = '<p>Your cart is empty. Add a product to get started.</p>';
    cartTotal.textContent = formatPrice(0);
    return;
  }

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)} × ${item.quantity}</p>
      </div>
      <div class="cart-item-qty">
        <button class="icon-button" onclick="changeQuantity(${item.id}, -1)">−</button>
        <button class="icon-button" onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
    `;
    cartItems.appendChild(itemElement);
  });

  cartTotal.textContent = formatPrice(total);
}

function changeQuantity(productId, delta) {
  const item = cart.get(productId);
  if (!item) return;
  item.quantity = Math.max(0, item.quantity + delta);
  if (item.quantity === 0) {
    cart.delete(productId);
  }
  updateCartCount();
  renderCartItems();
  saveCartToStorage();
}

function toggleWishlist(productId) {
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast('Removed from wishlist');
  } else {
    wishlist.add(productId);
    showToast('Added to wishlist');
  }
  updateWishlistCount();
  renderProductsFromArray(filteredProducts);
}

function openCart() {
  cartModal.classList.remove('hidden');
}

function closeCartModal() {
  cartModal.classList.add('hidden');
}

cartButton.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartModal);
checkoutButton.addEventListener('click', () => {
  if (cart.size === 0) {
    alert('Your cart is empty. Add items before checkout.');
    return;
  }
  cart.clear();
  updateCartCount();
  renderCartItems();
  alert('Thanks for your order!');
  closeCartModal();
});

window.renderCartItems = renderCartItems;
window.addToCart = addToCart;
window.changeQuantity = changeQuantity;
window.toggleWishlist = toggleWishlist;

renderProducts();
renderCartItems();

// --- Persistence ---
function saveCartToStorage() {
  const arr = Array.from(cart.entries());
  localStorage.setItem('shop_cart_v1', JSON.stringify(arr));
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem('shop_cart_v1');
    if (!raw) return;
    const arr = JSON.parse(raw);
    arr.forEach(([id, item]) => cart.set(Number(id), item));
  } catch (e) { console.warn('loadCart', e); }
}

// --- Product detail modal handlers ---
function openProductModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  modalImage.src = p.image;
  modalTitle.textContent = p.name;
  modalDesc.textContent = p.description;
  modalPrice.textContent = formatPrice(p.price);
  modalAdd.onclick = () => { addToCart(p.id); closeProductModalFunc(); };
  productModal.classList.remove('hidden');
}

function closeProductModalFunc() {
  productModal.classList.add('hidden');
}

closeProductModal.addEventListener('click', closeProductModalFunc);

// --- Search & filter ---
function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = activeChip === 'all' ? categoryFilter.value : activeChip;
  filteredProducts = products.filter(p => {
    const matchCat = cat === 'all' ? true : (p.category === cat);
    const matchQ = q === '' ? true : (p.name.toLowerCase().includes(q) || (p.tags && p.tags.join(' ').includes(q)) || p.description.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  if (sortValue === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProductsFromArray(filteredProducts);
}

function renderProductsFromArray(list) {
  productGrid.innerHTML = list.map(product => `
    <article class="product-card" onclick="openProductModal(${product.id})">
      <span class="product-badge">${product.category.toUpperCase()}</span>
      <img src="${getProductImage(product)}" alt="${product.name}" onerror="this.src='${defaultProductImage}'" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="rating-pill">★ 4.5</span>
        <span class="delivery-pill">Free delivery</span>
      </div>
      <div class="product-actions">
        <span class="price">${formatPrice(product.price)}</span>
        <button class="button primary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to cart</button>
      </div>
      <button class="chip" onclick="event.stopPropagation(); toggleWishlist(${product.id})">${wishlist.has(product.id) ? '♥ Saved' : '♡ Save'} </button>
    </article>
  `).join('');
}

searchInput.addEventListener('input', () => applyFilters());
categoryFilter.addEventListener('change', () => {
  activeChip = 'all';
  document.querySelectorAll('.chip').forEach(btn => btn.classList.toggle('active', btn.dataset.chip === 'all'));
  applyFilters();
});
sortFilter.addEventListener('change', (event) => {
  sortValue = event.target.value;
  applyFilters();
});
quickFilters.addEventListener('click', (event) => {
  const chip = event.target.closest('.chip');
  if (!chip) return;
  activeChip = chip.dataset.chip;
  document.querySelectorAll('.chip').forEach(btn => btn.classList.toggle('active', btn === chip));
  categoryFilter.value = activeChip === 'all' ? 'all' : activeChip;
  applyFilters();
});

// Load persisted cart then render
loadCartFromStorage();
updateCartCount();
updateWishlistCount();
renderCartItems();
applyFilters();
