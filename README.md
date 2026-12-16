# OmniStore

A modern, minimal electronics e-commerce storefront built with React and Vite for the **SkillMe React Frontend Internship** (Week 1 & Week 2).

- **Live Website**: [https://pruthviraj-patil20.github.io/OmniStore/](https://pruthviraj-patil20.github.io/OmniStore/)

---

## Week 1 Completed Features (Storefront Foundation)

- Clean, scalable React + Vite project architecture with separate `components/`, `styles/`, and `data/` directories.
- **Sticky Navigation Header**: Custom OmniStore branding, smooth-scrolling section links (`Home`, `Products`, `Deals`), shopping cart trigger, and accessible mobile hamburger menu.
- **Hero Showcase**: Two-column hero section with entrance motion, floating studio product display, and smooth-scroll CTA button.
- **Dynamic Product Grid & Reusable Cards**: Displays 12 electronics products from `src/data/products.js` using responsive CSS Grid (4 columns on large desktop, 3 on laptop, 2 on tablet, 1 on mobile), local studio product images, INR formatting (`toLocaleString('en-IN')`), and conditional `Sale` badges.
- **Top Deals Section**: Reuses `ProductGrid` filtered to `onSale` products.
- **Accessible & Motion-Aware UI**: Keyboard focus styles, semantic landmarks, and `prefers-reduced-motion` support.

## Week 2 Completed Features (Shopping Cart & Search with State)

### Shopping Cart Functionality
- **Immutable Cart State (`App.jsx`)**: Managed via `useState([])` with functional updates (`handleAddToCart`, `handleIncreaseQuantity`, `handleDecreaseQuantity`, `handleRemoveFromCart`, `handleClearCart`) — never mutating state directly.
- **Add to Cart on Every Product Card**: Added a responsive, accessible Add to Cart button (available in both Featured Products and Top Deals) wired via props (`App` → `ProductGrid` → `ProductCard`).
- **Toast Notifications (`Toast.jsx`)**: Displays a confirmation toast (e.g., `"Sony WH-1000XM5 Headphones added to your cart."`) that auto-dismisses after ~2.6 seconds.
- **Sliding Shopping Cart Drawer (`Cart.jsx` & `CartItem.jsx`)**:
  - Opens from the right with a semi-transparent backdrop, scrollable item list, and fixed summary footer.
  - Displays thumbnail, title, category, unit price, `+` / `-` quantity controls, remove button, and item subtotal.
  - Automatically increments quantity for duplicate additions and removes items when quantity reaches `0`.
  - Calculates live item count and total INR price dynamically with `Array.prototype.reduce()`.
  - Closes on close button click, backdrop click, `Escape` key, or `Continue Shopping`, while locking background scroll, trapping keyboard focus, and restoring focus on close.
- **Empty Cart State**: Displays a shopping bag icon, `"Your cart is empty"`, helpful message, and a `"Start Shopping"` CTA that closes the drawer and scrolls to `#products`.
- **Animated Live Cart Counter**: Header badge updates immediately across all cart actions with a subtle pop animation.

### Live Product Search (`SearchBar.jsx`)
- Controlled search input (`const [search, setSearch] = useState("")`) placed above the Featured Products grid.
- Case-insensitive title matching that trims surrounding whitespace and updates results in real time without affecting the `Top Deals` section.
- Includes a clear search button (`X`), live results counter, and a `"No products found"` empty state with a `"Clear Filters"` button.

### Category Filters (`CategoryFilter.jsx`)
- Dynamically generates pill-shaped category buttons from `src/data/products.js` including an `"All Products"` option.
- Works seamlessly alongside live search, with horizontal scroll support on mobile devices.

---

## Technology Stack

- **React 19** (Functional Components, `useState`, `useEffect`, `useRef`, Props)
- **Vite**
- **JavaScript (ES6+)** & **JSX**
- **Pure CSS3** (CSS Grid, Flexbox, Custom Properties, Animations)
- **Lucide React** (Icons)

## Folder Structure

```text
omnistore/
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── components/
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── SearchBar.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── products.js
│   ├── styles/
│   │   ├── Cart.css
│   │   ├── CartItem.css
│   │   ├── CategoryFilter.css
│   │   ├── Footer.css
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── ProductCard.css
│   │   ├── ProductGrid.css
│   │   ├── SearchBar.css
│   │   └── Toast.css
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation Instructions

```bash
# 1. Clone or navigate to the project directory
cd omnistore

# 2. Install dependencies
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

## React Concepts Used

- **React `useState` & Functional Updates**: Managing `cart`, `isCartOpen`, `search`, `selectedCategory`, and `toastMessage` cleanly with immutable state updates.
- **React Props & Lifting State Up**: Keeping shared state in `App.jsx` and passing state + event handlers down to `Header`, `SearchBar`, `CategoryFilter`, `ProductGrid`, `ProductCard`, `Cart`, `CartItem`, and `Toast`.
- **Controlled Inputs**: Synchronizing the search input value with React state.
- **Array `map()`, `filter()`, and `reduce()`**: Rendering product and cart lists, filtering products by search query and category, updating/removing cart items immutably, and computing live `totalItems` and `totalPrice`.
- **Conditional Rendering & Accessibility**: Rendering sale badges, empty cart/search states, toast notifications, `Escape` key handling, focus trapping, and scroll locking.

## Author

- **Author**: Pruthviraj Patil
- **Internship**: SkillMe React Frontend Internship
