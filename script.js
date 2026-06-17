// ===========================
// ELORA — Main Script
// ===========================

// ===================== PRODUCT DATA =====================
const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Rose Garden Lehenga Set',
    category: 'Festive Lehenga Sets',
    price: 4800,
    oldPrice: 6200,
    badge: 'bestseller',
    emoji: '🌸',
    gradient: 'grad-1',
    description: 'A dreamy rose-pink lehenga set adorned with intricate floral embroidery. Perfect for weddings, Eid celebrations, and festive gatherings. Crafted from premium silk-blend fabric with a matching dupatta and blouse.',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    tags: ['Silk Blend', 'Hand Embroidered', 'Festival Wear'],
    rating: 4.9,
    reviews: 128
  },
  {
    id: 'p2',
    name: 'Lavender Mist Frock',
    category: 'Party Dresses',
    price: 2950,
    oldPrice: null,
    badge: 'new',
    emoji: '💜',
    gradient: 'grad-2',
    description: 'A whimsical lavender organza frock with delicate smocking at the waist and puff sleeves. The tiered skirt creates a beautiful silhouette for any special occasion.',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
    tags: ['Organza', 'Party Wear', 'Princess Style'],
    rating: 4.7,
    reviews: 64
  },
  {
    id: 'p3',
    name: 'Mint Blossom Kurti Set',
    category: 'Casual Ethnic Wear',
    price: 1850,
    oldPrice: 2400,
    badge: 'sale',
    emoji: '🌿',
    gradient: 'grad-3',
    description: 'A relaxed yet elegant mint kurti paired with printed palazzo trousers. Ideal for casual ethnic outings, school events, and family gatherings. Made from breathable cotton for all-day comfort.',
    sizes: ['3Y', '4Y', '5Y', '6Y', '7Y', '8Y', '10Y'],
    tags: ['Cotton', 'Casual', 'Palazzo Set'],
    rating: 4.8,
    reviews: 91
  },
  {
    id: 'p4',
    name: 'Peach Eid Sharara',
    category: 'Eid Collection',
    price: 5500,
    oldPrice: null,
    badge: 'new',
    emoji: '🍑',
    gradient: 'grad-4',
    description: 'A luxurious peach sharara set featuring hand-painted floral motifs and gold zari work. The wide-leg sharara adds grace and elegance, making it the perfect Eid outfit for little girls.',
    sizes: ['3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    tags: ['Zari Work', 'Eid Special', 'Sharara'],
    rating: 5.0,
    reviews: 47
  },
  {
    id: 'p5',
    name: 'Ivory Bridal Mini Gown',
    category: 'Bridal Mini Collection',
    price: 8900,
    oldPrice: 11000,
    badge: 'luxury',
    emoji: '👑',
    gradient: 'grad-5',
    description: 'A show-stopping ivory and gold bridal mini gown for the littlest VIP at the wedding. Features a corseted bodice with pearl detailing and a dramatic ball gown skirt with tulle layers.',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
    tags: ['Luxury', 'Bridal', 'Tulle Gown'],
    rating: 5.0,
    reviews: 29
  },
  {
    id: 'p6',
    name: 'Blush Anarkali Set',
    category: 'Festive Lehenga Sets',
    price: 3600,
    oldPrice: null,
    badge: null,
    emoji: '🌷',
    gradient: 'grad-1',
    description: 'A floor-length blush pink anarkali with mirror work and thread embroidery at the neckline and hem. Comes with matching churidar and dupatta for a complete festive look.',
    sizes: ['3Y', '4Y', '5Y', '6Y', '7Y', '8Y', '10Y'],
    tags: ['Mirror Work', 'Anarkali', 'Festive'],
    rating: 4.6,
    reviews: 73
  },
  {
    id: 'p7',
    name: 'Golden Eid Gharara',
    category: 'Eid Collection',
    price: 6200,
    oldPrice: 7800,
    badge: 'sale',
    emoji: '✨',
    gradient: 'grad-2',
    description: 'A regal golden gharara set with intricate cutwork and stone embellishments. The cropped kameez and wide gharara trousers create an authentic traditional silhouette for Eid festivities.',
    sizes: ['4Y', '5Y', '6Y', '7Y', '8Y'],
    tags: ['Stone Work', 'Eid', 'Gharara'],
    rating: 4.9,
    reviews: 55
  },
  {
    id: 'p8',
    name: 'Lilac Princess Gown',
    category: 'Party Dresses',
    price: 3200,
    oldPrice: null,
    badge: 'new',
    emoji: '🫧',
    gradient: 'grad-3',
    description: 'A fairytale lilac gown with a full tulle skirt and velvet bodice. The sweetheart neckline and butterfly sleeves add a magical touch to birthday parties and special celebrations.',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y'],
    tags: ['Tulle', 'Birthday', 'Princess'],
    rating: 4.8,
    reviews: 82
  }
];

// ===================== STORAGE HELPERS =====================
function getProducts() {
  const stored = localStorage.getItem('elora_products');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('elora_products', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  localStorage.setItem('elora_products', JSON.stringify(products));
}

function getCart() {
  const stored = localStorage.getItem('elora_cart');
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  localStorage.setItem('elora_cart', JSON.stringify(cart));
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// ===================== CART OPERATIONS =====================
function addToCart(productId, qty = 1, size = '') {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existingIdx = cart.findIndex(item => item.id === productId && item.size === size);

  if (existingIdx > -1) {
    cart[existingIdx].qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      emoji: product.emoji,
      gradient: product.gradient,
      size: size || (product.sizes ? product.sizes[2] || product.sizes[0] : ''),
      qty: qty
    });
  }

  saveCart(cart);
  showNotification(`✨ ${product.name} added to cart!`);
}

function removeFromCart(productId, size) {
  let cart = getCart();
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  saveCart(cart);
}

function updateCartQty(productId, size, newQty) {
  let cart = getCart();
  const idx = cart.findIndex(item => item.id === productId && item.size === size);
  if (idx > -1) {
    if (newQty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty = newQty;
    }
  }
  saveCart(cart);
}

// ===================== UI HELPERS =====================
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

function showNotification(msg) {
  let notif = document.getElementById('float-notif');
  if (!notif) {
    notif = document.createElement('div');
    notif.id = 'float-notif';
    notif.className = 'float-notif';
    document.body.appendChild(notif);
  }
  notif.textContent = msg;
  notif.classList.add('show');
  clearTimeout(notif._timeout);
  notif._timeout = setTimeout(() => notif.classList.remove('show'), 3000);
}

function formatPrice(p) {
  return 'PKR ' + p.toLocaleString();
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  return s;
}

// ===================== NAVBAR =====================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
      }
    });
  }

  // Set active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  updateCartBadge();
}

// ===================== BACK TO TOP =====================
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===================== PRODUCT CARD BUILDER =====================
function buildProductCard(product, linkPrefix = '') {
  const badge = product.badge
    ? `<span class="product-badge ${product.badge}">${product.badge}</span>`
    : '';
  const oldPrice = product.oldPrice
    ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>`
    : '';

  return `
    <div class="product-card" onclick="window.location='${linkPrefix}product.html?id=${product.id}'">
      <div class="product-card-img">
        <div class="img-placeholder ${product.gradient}">
          <span style="font-size:3.5rem">${product.emoji}</span>
          <p>${product.name.split(' ').slice(0,2).join(' ')}</p>
        </div>
        ${badge}
        <button class="product-wishlist" onclick="event.stopPropagation(); toggleWishlist('${product.id}', this)" title="Wishlist">🤍</button>
        <div class="product-overlay-btn">
          <button class="btn" onclick="event.stopPropagation(); addToCart('${product.id}')">
            🛍️ Add to Cart
          </button>
        </div>
      </div>
      <div class="product-card-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <div class="product-price">
          <span class="price">${formatPrice(product.price)}</span>
          ${oldPrice}
        </div>
      </div>
    </div>
  `;
}

function toggleWishlist(id, btn) {
  const isLiked = btn.textContent === '❤️';
  btn.textContent = isLiked ? '🤍' : '❤️';
  showNotification(isLiked ? 'Removed from wishlist' : '❤️ Added to wishlist!');
}

// ===================== ADD PRODUCT MODAL =====================
function initAddProductModal() {
  const btn = document.getElementById('add-product-btn');
  const overlay = document.getElementById('add-product-modal');
  const closeBtn = document.getElementById('modal-close');
  const form = document.getElementById('add-product-form');

  if (!btn || !overlay) return;

  btn.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn?.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const newProduct = {
      id: 'p' + Date.now(),
      name: data.get('name'),
      category: data.get('category'),
      price: parseInt(data.get('price')),
      oldPrice: data.get('oldPrice') ? parseInt(data.get('oldPrice')) : null,
      badge: data.get('badge') || null,
      emoji: data.get('emoji') || '🌸',
      gradient: data.get('gradient') || 'grad-1',
      description: data.get('description') || 'A beautiful ethnic kids outfit from Elora boutique.',
      sizes: ['3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
      tags: [],
      rating: 5.0,
      reviews: 0
    };
    const products = getProducts();
    products.push(newProduct);
    saveProducts(products);
    overlay.classList.remove('open');
    form.reset();
    showNotification('✅ Product added successfully!');
    if (typeof renderShopProducts === 'function') renderShopProducts();
    if (typeof renderFeaturedProducts === 'function') renderFeaturedProducts();
  });
}

// ===================== NEWSLETTER FORM =====================
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    showNotification('💌 Thank you for subscribing to Elora!');
    input.value = '';
  });
}

// ===================== CONTACT FORM =====================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('✉️ Message sent! We\'ll be in touch soon.');
    form.reset();
  });
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initBackToTop();
  initAddProductModal();
  initNewsletter();
  initContactForm();

  // Page-specific inits
  if (typeof initHomePage === 'function') initHomePage();
  if (typeof initShopPage === 'function') initShopPage();
  if (typeof initProductPage === 'function') initProductPage();
  if (typeof initCartPage === 'function') initCartPage();
});
