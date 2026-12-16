# OmniStore

A modern, minimal electronics e-commerce storefront built with React and Vite for the **SkillMe React Frontend Internship (Week 1)**.

## Week 1 Objectives

- Remove starter Vite/React boilerplate and establish a clean, scalable project architecture.
- Build modular, reusable React functional components (`Header`, `Hero`, `ProductGrid`, `ProductCard`, `Footer`).
- Pass structured catalog data into components using React props and render lists dynamically with `.map()` and unique `key` props.
- Design a responsive, accessible light-theme UI using pure CSS Grid, Flexbox, and custom CSS variables.

## Features

- **Sticky Navigation Header**: Custom OmniStore branding, smooth-scrolling section links (`Home`, `Products`, `Deals`), static shopping cart badge (`0`), and accessible mobile hamburger menu.
- **Hero Showcase**: Balanced two-column hero section with entrance motion, floating product display, and smooth-scroll CTA button.
- **Dynamic Product Grid**: Displays 12 electronic products dynamically from `src/data/products.js` with responsive CSS Grid breakpoints (4 columns on large desktop, 3 on laptop, 2 on tablet, 1 on mobile).
- **Reusable Product Cards**: Displays high-resolution local studio product imagery (`object-fit: contain`), category label, title, INR currency formatting (`Intl` / `toLocaleString('en-IN')`), and conditional `Sale` badge.
- **Top Deals Section**: Reuses `ProductGrid` filtered to `onSale` products for the `Deals` navigation anchor.
- **Accessible & Motion-Aware**: Keyboard-friendly focus states, semantic landmarks, and `prefers-reduced-motion` support.

## Technology Stack

- **React 19** (Functional Components & Props)
- **Vite**
- **JavaScript (ES6+)** & **JSX**
- **Pure CSS3** (CSS Grid, Flexbox, Custom Properties)
- **Lucide React** (Icons)

## Folder Structure

```text
omnistore/
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductGrid.jsx
│   ├── data/
│   │   └── products.js
│   ├── styles/
│   │   ├── Footer.css
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── ProductCard.css
│   │   └── ProductGrid.css
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation Instructions

```bash
# 1. Navigate to the project directory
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

- **Functional Components**: Clean UI building blocks separated by responsibility.
- **Props**: Passing product objects (`product`), catalog lists (`products`), section metadata (`title`, `subtitle`, `id`), and `cartCount` cleanly from parent to child.
- **List Rendering & Keys**: Iterating over `products` with `.map()` and assigning `key={product.id}`.
- **Conditional Rendering**: Rendering the `Sale` badge only when `onSale` is `true` and toggling the responsive mobile menu with `useState` + `useEffect`.

## Future Improvements

- Interactive shopping cart state and Add-to-Cart functionality
- Category filtering and live product search
- Product detail modal / routing views
- Persistent cart storage and checkout flow

## Author

- **Author**: Pruthviraj Patil
- **Internship**: SkillMe React Frontend Internship
# OmniStore
