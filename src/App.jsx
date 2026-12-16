import { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Toast from './components/Toast';
import products from './data/products';
import './App.css';

const categories = [
  'All Products',
  ...new Set(products.map((product) => product.category)),
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
      toastTimerRef.current = null;
    }, 2600);
  };

  const handleDismissToast = () => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage('');
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prevCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          qty: 1,
        },
      ];
    });
    showToast(`${product.title} added to your cart.`);
  };

  const handleIncreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('All Products');
  };

  const handleStartShopping = () => {
    setIsCartOpen(false);
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const normalizedSearch = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All Products' ||
      product.category === selectedCategory;
    const matchesSearch =
      normalizedSearch === '' ||
      product.title.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  const dealProducts = products.filter((product) => product.onSale);

  return (
    <div className="app-shell">
      <Header
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="app-main">
        <Hero />
        <ProductGrid
          id="products"
          title="Featured Products"
          subtitle="Thoughtfully curated electronics and smart essentials designed for modern living."
          products={filteredProducts}
          onAddToCart={handleAddToCart}
          onClearFilters={handleClearFilters}
          toolbar={
            <>
              <SearchBar
                value={search}
                onChange={setSearch}
                onClear={() => setSearch('')}
                resultsCount={filteredProducts.length}
                totalCount={products.length}
              />
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </>
          }
        />
        <ProductGrid
          id="deals"
          title="Top Deals"
          subtitle="Limited-time offers on our most sought-after audio, display, and mobile hardware."
          products={dealProducts}
          variant="deals"
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        cart={cart}
        totalItems={totalItems}
        totalPrice={totalPrice}
        onClose={() => setIsCartOpen(false)}
        onIncrease={handleIncreaseQuantity}
        onDecrease={handleDecreaseQuantity}
        onRemove={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onStartShopping={handleStartShopping}
      />

      <Toast message={toastMessage} onDismiss={handleDismissToast} />
    </div>
  );
}

export default App;
