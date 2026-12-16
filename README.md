# OmniStore – Modern E-Commerce Marketplace

OmniStore is a responsive, modern e-commerce storefront built with **React**, **Vite**, **React Router DOM**, and the **Context API** for the **SkillMe React Frontend Internship** (Weeks 1–4).

- **Live Website**: [https://pruthviraj-patil20.github.io/OmniStore/](https://pruthviraj-patil20.github.io/OmniStore/)
- **GitHub Repository**: [https://github.com/Pruthviraj-patil20/OmniStore](https://github.com/Pruthviraj-patil20.github.io/OmniStore/)

---

## Key Features

- **Live Product Catalogue & Filtering**: Fetches real products and categories from the DummyJSON API with live search, category pills, category caching, and a dedicated Top Deals section.
- **Dynamic Product Details**: Multi-image product gallery, ratings, specifications, shipping/warranty policies, customer reviews, stock-bounded quantity selector, and related products.
- **Global Cart with Context API**: Centralized shopping cart state (`CartContext` + `useCart` hook) consumed directly by `Header`, `ProductCard`, `ProductDetail`, `Cart`, `CartItem`, `Checkout`, and `OrderSummary` with zero cart prop drilling.
- **Persistent Shopping Cart (`localStorage`)**: Saves cart items and quantities under `omnistore_cart` using lazy `useState` initialization, safe JSON parsing/validation, and automatic cleanup on order placement or cart clear.
- **Coupon Discount System (`SKILLME10`)**: Case-insensitive, whitespace-trimmed coupon application for **10% off** the cart subtotal with automatic recalculation, duplicate-application protection, and instant removal.
- **Multi-Step Demonstration Checkout**: Controlled delivery information form with field-level validation, first-invalid-field auto-focus, sticky `OrderSummary`, `Cart → Checkout → Confirmation` progress indicator, and simulated order placement (`OMNI-YYYY-XXXXXX`).
- **Order Confirmation & Route Guards**: Animated confirmation page preserving the completed order summary after cart reset, plus graceful empty-state handling on `/checkout` and `/order-confirmation`.

---

## Technology Stack

- **React 19** (`createContext`, `useContext`, `useState`, `useEffect`, `useRef`, `useCallback`, `useId`)
- **React Router DOM v7** (`HashRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`, `useLocation`)
- **Vite 8**
- **JavaScript (ES6+)** & **JSX**
- **Pure CSS3** (Custom Properties, Grid, Flexbox, Animations, `prefers-reduced-motion`)
- **DummyJSON REST API** (`fetch`, `async/await`, `AbortController`)
- **Browser LocalStorage API**
- **Lucide React** (Icons)
- **Oxlint** (Linting)

---

## Project Architecture

```text
omnistore/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── components/
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── CheckoutForm.jsx
│   │   ├── CheckoutProgress.jsx
│   │   ├── CouponInput.jsx
│   │   ├── ErrorState.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── OrderSummary.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGallery.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── RelatedProducts.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StarRating.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── cartContextObject.js
│   ├── hooks/
│   │   └── useCart.js
│   ├── pages/
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── OrderConfirmation.jsx
│   │   └── ProductDetail.jsx
│   ├── services/
│   │   └── productApi.js
│   ├── styles/
│   │   ├── Cart.css
│   │   ├── CartItem.css
│   │   ├── CategoryFilter.css
│   │   ├── Checkout.css
│   │   ├── CheckoutForm.css
│   │   ├── CheckoutProgress.css
│   │   ├── CouponInput.css
│   │   ├── ErrorState.css
│   │   ├── Footer.css
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── Home.css
│   │   ├── LoadingSkeleton.css
│   │   ├── NotFound.css
│   │   ├── OrderConfirmation.css
│   │   ├── OrderSummary.css
│   │   ├── ProductCard.css
│   │   ├── ProductDetail.css
│   │   ├── ProductGallery.css
│   │   ├── ProductGrid.css
│   │   ├── RelatedProducts.css
│   │   ├── SearchBar.css
│   │   ├── StarRating.css
│   │   └── Toast.css
│   ├── utils/
│   │   ├── formatPrice.js
│   │   ├── generateOrderId.js
│   │   ├── imageFallback.js
│   │   └── validation.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

---

## Installation Instructions

```bash
# 1. Clone the repository
git clone https://github.com/Pruthviraj-patil20/OmniStore.git

# 2. Navigate into the project directory
cd omnistore

# 3. Install dependencies
npm install
```

## Available NPM Commands

```bash
# Start local development server
npm run dev

# Build production bundle (default base '/OmniStore/' for GitHub Pages)
npm run build

# Build production bundle for root-domain hosting (Netlify / Vercel / custom)
VITE_BASE_PATH=/ npm run build

# Preview production build locally
npm run preview

# Run linter (oxlint)
npm run lint
```

---

## Core Technical Implementations

### DummyJSON API Integration
- Separated into `src/services/productApi.js` using `async/await`, `response.ok` checks, `try/catch`, and `AbortController` cleanup.
- Endpoints used:
  - `GET https://dummyjson.com/products?limit=30`
  - `GET https://dummyjson.com/products/categories`
  - `GET https://dummyjson.com/products/category/{slug}`
  - `GET https://dummyjson.com/products/{id}`
- `src/utils/normalizeProduct.js` and `src/utils/formatPrice.js` normalize optional API fields and convert USD prices into INR (`1 USD = ₹85 INR` demo rate) formatted with `toLocaleString('en-IN')`.

### React Router Implementation
- Uses `HashRouter` in `src/main.jsx` for GitHub Pages subdirectory compatibility and reliable page refresh across all routes:
  - `/` — Home (`Home.jsx`)
  - `/product/:id` — Product Details (`ProductDetail.jsx`)
  - `/checkout` — Checkout (`Checkout.jsx`)
  - `/order-confirmation` — Order Confirmation (`OrderConfirmation.jsx`)
  - `*` — Custom 404 Page (`NotFound.jsx`)

### Context API Implementation
- `src/context/CartContext.jsx` (`CartProvider`) and `src/hooks/useCart.js` (`useCart`) manage global cart state immutably and expose:
  `cart`, `addToCart`, `removeFromCart`, `increaseQuantity`, `decreaseQuantity`, `updateQuantity`, `clearCart`, `totalItems`, `subtotal`, `discount`, `totalAmount`, `applyCoupon`, and `removeCoupon`.
- Prevents duplicate cart rows, automatically removes items when quantity reaches `0`, and computes totals with `Array.prototype.reduce()`.

### LocalStorage Persistence
- Persists cart items under the key `omnistore_cart`.
- Uses lazy initialization (`useState(loadCartFromStorage)`) to prevent accidental overwrites on startup.
- Validates every stored item entry and handles corrupted JSON or unavailable `localStorage` gracefully.
- Clears `omnistore_cart` when the cart is emptied or after a demonstration order is placed.
- **Privacy safeguard**: Mobile numbers, street addresses, and checkout form inputs are never written to `localStorage`.

### Checkout Validation
- Implemented in `src/utils/validation.js` and `src/components/CheckoutForm.jsx` using controlled `useState` inputs:
  - **Full Name**: Required, rejects whitespace-only values.
  - **Mobile Number**: Required, numeric digits only, exactly 10 digits.
  - **Full Delivery Address**: Required, rejects whitespace-only values.
  - **City & State**: Required, reject whitespace-only values.
  - **Pincode**: Required, numeric digits only, exactly 6 digits.
- Displays field-level error messages, subtle red borders, immediate error clearing when corrected, and automatic focus on the first invalid field upon submission.

### Coupon Functionality
- Supports coupon code **`SKILLME10`** (case-insensitive, trimmed) for **10% off** the cart subtotal.
- Recalculates automatically when item quantities change, prevents applying the same coupon twice, prevents negative totals, and resets when the cart is cleared or an order is placed.

### Demo Checkout Disclaimer
- **Demonstration Only**: OmniStore does not integrate real payment gateways or collect card numbers, UPI PINs, or banking credentials. All orders placed through `/checkout` generate a simulated order ID (e.g., `OMNI-2026-AB1234`) for frontend internship demonstration purposes.

---

## Four-Week Internship Progress

### Week 1 Achievements (Storefront Foundation)
- Built modular React + Vite architecture with separate `components/` and `styles/` directories.
- Created sticky responsive navigation header, two-column hero showcase, responsive product grid, INR formatting, and Top Deals section.

### Week 2 Achievements (Shopping Cart & Search with State)
- Implemented immutable cart state, sliding shopping cart drawer (`Cart.jsx` & `CartItem.jsx`) with focus trapping and keyboard accessibility, live search (`SearchBar.jsx`), category filter pills (`CategoryFilter.jsx`), and auto-dismissing toast notifications (`Toast.jsx`).

### Week 3 Achievements (Real Products, Detail Pages & Routing)
- Integrated the DummyJSON REST API with normalization, category caching, shimmer loading skeletons (`LoadingSkeleton.jsx`), reusable error states (`ErrorState.jsx`), `HashRouter` routes, full `ProductDetail.jsx` with `ProductGallery.jsx` and `RelatedProducts.jsx`, and custom `NotFound.jsx`.

### Week 4 Achievements (Global Cart, Persistence & Checkout System)
- Migrated all cart state and operations into `CartContext.jsx` and `useCart.js`, eliminating cart prop drilling across the entire component tree.
- Added resilient `localStorage` cart persistence (`omnistore_cart`).
- Upgraded the cart drawer with coupon support, subtotal/discount/total breakdown, and disabled-when-empty `Proceed to Checkout` flow.
- Built the complete `/checkout` and `/order-confirmation` experience (`Checkout.jsx`, `CheckoutForm.jsx`, `OrderSummary.jsx`, `CheckoutProgress.jsx`, `CouponInput.jsx`, `OrderConfirmation.jsx`) with controlled validation, `SKILLME10` 10% coupon discount, simulated order placement, and multi-platform deployment configuration.

---

## Deployment

### GitHub Pages (Preserved)
- `.github/workflows/deploy.yml` builds and deploys `./dist` to GitHub Pages on pushes to `main`.
- `vite.config.js` defaults `base` to `'/OmniStore/'` for GitHub Pages.

### Netlify & Vercel (Root-Domain Hosting)
- `vite.config.js` automatically switches `base` to `'/'` when `NETLIFY`, `VERCEL`, or `VITE_BASE_PATH=/` is set, while `HashRouter` ensures all routes resolve cleanly without server-side rewrite issues.
- **Netlify**: Connect the GitHub repository (or run `VITE_BASE_PATH=/ npm run build` and upload `dist/`). `netlify.toml` is preconfigured with `command = "npm run build"` and `publish = "dist"`.
- **Vercel**: Import the GitHub repository. `vercel.json` is preconfigured with `"buildCommand": "npm run build"` and `"outputDirectory": "dist"`.

---

## Future Improvements

- Add product sorting (price low-to-high, high-to-low, top rated) and multi-facet filtering.
- Support optional wishlist persistence and recently viewed products history.
- Add automated unit and end-to-end tests using Vitest and Playwright.

---

## Author

- **Author**: Pruthviraj Patil
- **Internship**: SkillMe React Frontend Internship
