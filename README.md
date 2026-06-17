# 🌸 Elora — Little Traditions, Timeless Elegance

A fully static, front-end e-commerce website for **Elora Boutique**, a Pakistani ethnic kidswear brand. Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no backend required.

---

## 📁 Project Structure

```
elora/
├── index.html        # Homepage — hero, categories, featured products, testimonials
├── shop.html         # Shop page — full product listing with filters & sorting
├── product.html      # Product detail page — size selector, add to cart, related items
├── cart.html         # Shopping cart — item management, order summary, checkout prompt
├── about.html        # Brand story page — founder's story, values, team
├── style.css         # Global stylesheet — all design tokens, components, and layouts
└── script.js         # Shared JavaScript — data layer, cart logic, UI utilities
```

---

## 🚀 Getting Started

No installation or build step needed. Just open the files in a browser:

```bash
# Option 1 — Open directly
open index.html

# Option 2 — Serve locally (recommended to avoid localStorage CORS quirks)
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## ✨ Features

### 🏠 Homepage (`index.html`)
- Animated hero section with brand stats (500+ families, 80+ styles, 5★ rating)
- Scrolling marquee banner with collection highlights
- Category grid (Festive Lehenga Sets, Eid Collection, Casual Ethnic Wear, Party Dresses, Bridal Mini)
- Featured products section (first 4 from the product catalogue)
- Eid promotional banner with discount callout
- Customer testimonials section
- Newsletter subscription form

### 🛍️ Shop Page (`shop.html`)
- Full product grid with category, price, and badge filters
- Sort by price, rating, and newest
- URL query param support (`?cat=Eid Collection`) for deep linking from categories
- "Add Product" modal — admins can add new products directly from the UI

### 📦 Product Detail Page (`product.html`)
- Dynamic product loaded via URL query param (`?id=p1`)
- Size selector (age-based: 2Y–10Y)
- Quantity selector
- Add to cart with real-time notification toast
- Wishlist toggle
- Related products from the same category

### 🛒 Cart Page (`cart.html`)
- Full cart item list with quantity controls and removal
- Order summary with subtotal, shipping threshold, and total
- Free shipping on orders above PKR 3,000
- Recommended products section
- Checkout button (UI-ready, no payment integration)

### 📖 About Page (`about.html`)
- Brand origin story (founded 2020 by Aiza, named after her daughter Elora)
- Brand values and craftsmanship philosophy
- Stats and social links

---

## 🗃️ Data & State Management

All data is managed client-side via `localStorage`:

| Key | Contents |
|---|---|
| `elora_products` | Array of product objects (seeded from `DEFAULT_PRODUCTS` on first load) |
| `elora_cart` | Array of cart items `{ id, name, price, emoji, gradient, size, qty }` |

### Default Product Catalogue (8 items)

| ID | Name | Category | Price (PKR) |
|---|---|---|---|
| p1 | Rose Garden Lehenga Set | Festive Lehenga Sets | 4,800 |
| p2 | Lavender Mist Frock | Party Dresses | 2,950 |
| p3 | Mint Blossom Kurti Set | Casual Ethnic Wear | 1,850 |
| p4 | Peach Eid Sharara | Eid Collection | 5,500 |
| p5 | Ivory Bridal Mini Gown | Bridal Mini Collection | 8,900 |
| p6 | Blush Anarkali Set | Festive Lehenga Sets | 3,600 |
| p7 | Golden Eid Gharara | Eid Collection | 6,200 |
| p8 | Lilac Princess Gown | Party Dresses | 3,200 |

Products support: `name`, `category`, `price`, `oldPrice`, `badge` (new/bestseller/sale/luxury), `emoji`, `gradient`, `description`, `sizes`, `tags`, `rating`, `reviews`.

---

## 🎨 Design System

Defined as CSS custom properties in `style.css`:

### Colour Palette
| Token | Value | Usage |
|---|---|---|
| `--rose` | `#c97b8a` | Primary brand colour |
| `--rose-dark` | `#a85f6e` | Hover states |
| `--blush` | `#f0c8d0` | Accents |
| `--ivory` | `#fdf8f5` | Section backgrounds |
| `--lavender-light` | `#ede0f5` | Gradient 2 |
| `--mint-light` | `#d0f0e8` | Gradient 3 |

### Typography
- **Display / Logo:** `Playfair Display` (serif)
- **Script accents:** `Dancing Script` (cursive)
- **Body:** `Lato` (sans-serif)

### Card Gradients
Five gradient presets (`grad-1` to `grad-5`) used as product image placeholders — Blush Pink, Lavender, Mint Green, Peach, Soft Rose.

---

## 🔧 Key JavaScript Functions (`script.js`)

| Function | Description |
|---|---|
| `getProducts()` | Returns product list from localStorage (seeds defaults on first run) |
| `saveProducts(products)` | Persists product array to localStorage |
| `getCart()` / `saveCart(cart)` | Read/write cart from localStorage |
| `addToCart(id, qty, size)` | Adds or increments a cart item |
| `removeFromCart(id, size)` | Removes a specific cart line |
| `updateCartQty(id, size, qty)` | Updates quantity or removes if qty ≤ 0 |
| `buildProductCard(product)` | Returns HTML string for a product card |
| `showNotification(msg)` | Displays a floating toast notification for 3 seconds |
| `updateCartBadge()` | Syncs cart count badge in the navbar |
| `initNavbar()` | Sets up scroll behaviour, hamburger menu, active link detection |

---

## 📱 Responsive Behaviour

- Desktop: multi-column grids (products, categories, footer)
- Mobile: hamburger menu, single-column stacked layout
- Breakpoints handled entirely in CSS via media queries

---

## 🛠️ Customisation

**Add a new product via UI:** Click the **＋** button in the navbar on the homepage or shop page, fill in the form, and submit. The product is saved to localStorage immediately.

**Reset to defaults:** Clear localStorage in DevTools (`Application → Local Storage → Clear`) to restore the original 8 products and empty cart.

**Add a real payment gateway:** The checkout button in `cart.html` is a UI placeholder — wire it up to Stripe, HBL, or any PKR-compatible payment provider.

---

## 🌐 Pages Not Included

The navigation references `contact.html` which is **not included** in this release. A contact page with a form would complete the site (the `initContactForm()` function in `script.js` is already wired up and ready).

---

## 📄 License

This project is a front-end prototype for Elora Boutique. All content, brand identity, and product copy belong to Elora. Not licensed for redistribution.
