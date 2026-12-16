# OmniStore

A modern, minimal e-commerce storefront built with React and Vite for the **SkillMe React Frontend Internship** (Week 1, Week 2 & Week 3).

- **Live Website**: [https://pruthviraj-patil20.github.io/OmniStore/](https://pruthviraj-patil20.github.io/OmniStore/)

---

## Week 1 Completed Features (Storefront Foundation)

- Clean, scalable React + Vite project architecture with separate `components/` and `styles/` directories.
- **Sticky Navigation Header**: Custom OmniStore branding, smooth-scrolling section navigation (`Home`, `Products`, `Deals`), shopping cart trigger, and accessible mobile hamburger menu.
- **Hero Showcase**: Two-column hero section with entrance motion, floating studio product display, and smooth-scroll CTA button.
- **Dynamic Product Grid & Reusable Cards**: Responsive CSS Grid (4 columns on large desktop, 3 on laptop, 2 on tablet, 1 on mobile), INR currency formatting (`toLocaleString('en-IN')`), and conditional discount/sale badges.
- **Top Deals Section**: Reuses `ProductGrid` filtered to high-discount offers.
- **Accessible & Motion-Aware UI**: Keyboard focus styles, semantic landmarks, and `prefers-reduced-motion` support.

## Week 2 Completed Features (Shopping Cart & Search with State)

### Shopping Cart Functionality
- **Immutable Cart State (`App.jsx`)**: Managed via `useState([])` with functional updates (`handleAddToCart`, `handleIncreaseQuantity`, `handleDecreaseQuantity`, `handleRemoveFromCart`, `handleClearCart`) — never mutating state directly.
- **Add to Cart on Every Product Card**: Responsive, accessible Add to Cart button wired via props across all product views.
- **Toast Notifications (`Toast.jsx`)**: Displays a confirmation toast that auto-dismisses after ~2.6 seconds.
- **Sliding Shopping Cart Drawer (`Cart.jsx` & `CartItem.jsx`)**:
  - Opens from the right with a semi-transparent backdrop, scrollable item list, and fixed summary footer.
  - Displays thumbnail, title, category, unit price, `+` / `-` quantity controls, remove button, and item subtotal.
  - Automatically increments quantity for duplicate additions and removes items when quantity reaches `0`.
  - Calculates live item count and total INR price dynamically with `Array.prototype.reduce()`.
  - Closes on close button click, backdrop click, `Escape` key, or `Continue Shopping`, while locking background scroll, trapping keyboard focus, and restoring focus on close.
- **Empty Cart State**: Displays a shopping bag icon, `"Your cart is empty"`, helpful message, and a `"Start Shopping"` CTA.
- **Animated Live Cart Counter**: Header badge updates immediately across all cart actions with a subtle pop animation.

### Live Product Search & Category Filters
- Controlled search input (`SearchBar.jsx`) with case-insensitive matching, clear search button, live results counter, and `"No products found"` empty state with `"Clear Filters"`.
- Pill-shaped `CategoryFilter.jsx` with horizontal scroll support on mobile devices.

## Week 3 Completed Features (Real Products, Detail Pages & Routing)

### API Integration & Data Normalization
- Replaced the hardcoded local catalogue with live product data fetched from the **DummyJSON Products API**.
- Separated API logic into `src/services/productApi.js` using `async/await`, `fetch`, `response.ok` validation, `try/catch/finally`, and `AbortController` cleanup.
- Built `src/utils/normalizeProduct.js` and `src/utils/formatPrice.js` to normalize optional/missing API fields (images, ratings, stock, brand, reviews, warranty, shipping) and convert USD prices to INR consistently using a documented demo conversion rate (`1 USD = ₹85 INR`) without double-applying discounts.
- Added category response caching (`categoryCacheRef`) to avoid unnecessary duplicate API calls when switching between categories or returning from detail pages.

### API Endpoints Used
- **Initial Catalogue (30 products)**: `GET https://dummyjson.com/products?limit=30`
- **All Product Categories**: `GET https://dummyjson.com/products/categories`
- **Products by Category**: `GET https://dummyjson.com/products/category/{slug}`
- **Single Product Details**: `GET https://dummyjson.com/products/{id}`

### React Router Implementation (`react-router-dom`)
- Configured `HashRouter` in `src/main.jsx` for reliable GitHub Pages subdirectory (`/OmniStore/`) routing and direct page-refresh support (e.g. `https://pruthviraj-patil20.github.io/OmniStore/#/product/1`).
- **Routes (`App.jsx`)**:
  - `/` → `Home.jsx` (Hero, Featured Products with Search & Category Filters, Top Deals)
  - `/product/:id` → `ProductDetail.jsx` (Dynamic product details fetched by `useParams()` ID)
  - `*` → `NotFound.jsx` (Custom 404 page)
- Updated `Header`, `Footer`, and `Cart` navigation so section scrolling (`Products`, `Deals`) works smoothly with `HashRouter`, including when navigating back from product detail or 404 pages, while keeping cart, search, and category state preserved above `<Routes>`.

### Product Details Page (`ProductDetail.jsx`)
- **Interactive Image Gallery (`ProductGallery.jsx`)**: Main preview image with hover zoom, smooth image transitions, broken-image fallback, and clickable thumbnail strip with active indicator.
- **Complete Product Overview**: Breadcrumb navigation, category and brand badges, `StarRating.jsx`, normalized INR pricing with pre-discount reference and discount pill, stock availability status, quantity selector bounded by available stock, Add to Cart integration, and Back to Products button.
- **Additional Sections**: Real API specifications, shipping/warranty/return policies, customer reviews, and `RelatedProducts.jsx` from the same category.

### Loading & Error Handling
- **`LoadingSkeleton.jsx`**: Shimmer skeleton layouts matching both the product grid and two-column product detail page (respecting `prefers-reduced-motion`).
- **`ErrorState.jsx`**: Reusable error UI handling network failures, HTTP errors, broken images, invalid product IDs (`"Product Not Found"`), and category fetch failures with working **Try Again** retry actions.
- **`NotFound.jsx`**: Custom 404 page with illustration icon, `Page Not Found` message, **Back to Home**, and **Browse Products** actions.

---

## Technologies Used

- **React 19** (Functional Components, `useState`, `useEffect`, `useRef`, `useId`, Props)
- **React Router DOM** (`HashRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`, `useLocation`)
- **Vite**
- **JavaScript (ES6+)** & **JSX**
- **Pure CSS3** (CSS Grid, Flexbox, Custom Properties, Shimmer & Hover Animations)
- **DummyJSON REST API** (`Fetch API`, `AbortController`)
- **Lucide React** (Icons)

## Folder Structure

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
│   │   ├── ErrorState.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGallery.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── RelatedProducts.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StarRating.jsx
│   │   └── Toast.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── ProductDetail.jsx
│   ├── services/
│   │   └── productApi.js
│   ├── styles/
│   │   ├── Cart.css
│   │   ├── CartItem.css
│   │   ├── CategoryFilter.css
│   │   ├── ErrorState.css
│   │   ├── Footer.css
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── Home.css
│   │   ├── LoadingSkeleton.css
│   │   ├── NotFound.css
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
│   │   ├── imageFallback.js
│   │   └── normalizeProduct.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/Pruthviraj-patil20/OmniStore.git

# 2. Navigate to the project directory
cd omnistore

# 3. Install dependencies
npm install
```

## Development Commands

```bash
# Start local development server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Author

- **Author**: Pruthviraj Patil
- **Internship**: SkillMe React Frontend Internship
