import { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Toast from './components/Toast';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import NotFound from './pages/NotFound';
import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
} from './services/productApi';
import './App.css';

const ALL_CATEGORIES_OPTION = { slug: 'all', name: 'All Products' };
const CATALOGUE_ERROR_MESSAGE =
  'Unable to load products. Please check your connection and try again.';
const CATEGORIES_ERROR_MESSAGE =
  'Unable to load all product categories right now.';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [categories, setCategories] = useState([ALL_CATEGORIES_OPTION]);
  const [categoriesError, setCategoriesError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categoryCache, setCategoryCache] = useState({});
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [categoryError, setCategoryError] = useState(null);

  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const toastTimerRef = useRef(null);
  const catalogueControllerRef = useRef(null);
  const categoriesControllerRef = useRef(null);
  const categoryControllerRef = useRef(null);
  const categoryCacheRef = useRef({});

  const loadProductsCatalogue = async (signal) => {
    setLoading(true);
    setError(null);

    try {
      const loadedProducts = await fetchProducts(30, { signal });
      if (!signal.aborted) {
        setProducts(loadedProducts);
      }
    } catch (err) {
      if (err.name === 'AbortError' || signal.aborted) {
        return;
      }
      setError(CATALOGUE_ERROR_MESSAGE);
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  };

  const loadCategoriesList = async (signal) => {
    setCategoriesError(null);

    try {
      const apiCategories = await fetchCategories({ signal });
      if (!signal.aborted) {
        setCategories([ALL_CATEGORIES_OPTION, ...apiCategories]);
      }
    } catch (err) {
      if (err.name === 'AbortError' || signal.aborted) {
        return;
      }
      setCategories([ALL_CATEGORIES_OPTION]);
      setCategoriesError(CATEGORIES_ERROR_MESSAGE);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts(30, { signal: controller.signal })
      .then((loadedProducts) => {
        if (!controller.signal.aborted) {
          setProducts(loadedProducts);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(CATALOGUE_ERROR_MESSAGE);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    fetchCategories({ signal: controller.signal })
      .then((apiCategories) => {
        if (!controller.signal.aborted) {
          setCategories([ALL_CATEGORIES_OPTION, ...apiCategories]);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setCategories([ALL_CATEGORIES_OPTION]);
          setCategoriesError(CATEGORIES_ERROR_MESSAGE);
        }
      });

    return () => {
      controller.abort();
      if (catalogueControllerRef.current) {
        catalogueControllerRef.current.abort();
      }
      if (categoriesControllerRef.current) {
        categoriesControllerRef.current.abort();
      }
      if (categoryControllerRef.current) {
        categoryControllerRef.current.abort();
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleRetryCatalogue = () => {
    if (catalogueControllerRef.current) {
      catalogueControllerRef.current.abort();
    }
    const controller = new AbortController();
    catalogueControllerRef.current = controller;
    loadProductsCatalogue(controller.signal);

    if (categoriesError) {
      handleRetryCategories();
    }
  };

  const handleRetryCategories = () => {
    if (categoriesControllerRef.current) {
      categoriesControllerRef.current.abort();
    }
    const controller = new AbortController();
    categoriesControllerRef.current = controller;
    loadCategoriesList(controller.signal);
  };

  const loadCategoryProducts = async (slug) => {
    if (categoryControllerRef.current) {
      categoryControllerRef.current.abort();
    }

    const controller = new AbortController();
    categoryControllerRef.current = controller;

    setCategoryLoading(true);
    setCategoryError(null);

    try {
      const items = await fetchProductsByCategory(slug, {
        signal: controller.signal,
      });
      if (!controller.signal.aborted) {
        categoryCacheRef.current = {
          ...categoryCacheRef.current,
          [slug]: items,
        };
        setCategoryCache((prev) => ({
          ...prev,
          [slug]: items,
        }));
      }
    } catch (err) {
      if (err.name === 'AbortError' || controller.signal.aborted) {
        return;
      }
      setCategoryError(CATALOGUE_ERROR_MESSAGE);
    } finally {
      if (!controller.signal.aborted) {
        setCategoryLoading(false);
      }
    }
  };

  const handleSelectCategory = (slug) => {
    setSelectedCategory(slug);
    setCategoryError(null);

    if (slug === 'all') {
      if (categoryControllerRef.current) {
        categoryControllerRef.current.abort();
      }
      setCategoryLoading(false);
      return;
    }

    if (categoryCacheRef.current[slug]) {
      setCategoryLoading(false);
      return;
    }

    loadCategoryProducts(slug);
  };

  const handleRetryActiveGrid = () => {
    if (selectedCategory === 'all') {
      handleRetryCatalogue();
      return;
    }
    loadCategoryProducts(selectedCategory);
  };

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

  const handleAddToCart = (product, quantityToAdd = 1) => {
    const safeQuantity = Math.max(1, Math.floor(Number(quantityToAdd) || 1));

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + safeQuantity }
            : item
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.thumbnail || product.image,
          category: product.category,
          qty: safeQuantity,
        },
      ];
    });

    showToast(
      safeQuantity > 1
        ? `${safeQuantity} × ${product.title} added to your cart.`
        : `${product.title} added to your cart.`
    );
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
    handleSelectCategory('all');
  };

  const handleNavigateSection = (target) => {
    if (location.pathname === '/') {
      if (target === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    navigate('/', { state: { scrollTo: target } });
  };

  const handleStartShopping = () => {
    setIsCartOpen(false);
    handleNavigateSection('products');
  };

  const handleSelectCategoryAndBrowse = (slug) => {
    handleSelectCategory(slug);
    handleNavigateSection('products');
  };

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const isAllSelected = selectedCategory === 'all';
  const activeCatalog = isAllSelected
    ? products
    : categoryCache[selectedCategory] || [];
  const activeLoading = isAllSelected ? loading : categoryLoading;
  const activeError = isAllSelected ? error : categoryError;

  const normalizedSearch = search.trim().toLowerCase();
  const filteredProducts = activeCatalog.filter((product) => {
    if (!normalizedSearch) {
      return true;
    }
    return (
      product.title.toLowerCase().includes(normalizedSearch) ||
      (product.brand && product.brand.toLowerCase().includes(normalizedSearch))
    );
  });

  const dealProducts = products.filter((product) => product.onSale);

  return (
    <div className="app-shell">
      <Header
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                filteredProducts={filteredProducts}
                dealProducts={dealProducts}
                totalActiveCount={activeCatalog.length}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
                search={search}
                onSearchChange={setSearch}
                onClearSearch={() => setSearch('')}
                onClearFilters={handleClearFilters}
                loading={activeLoading}
                dealsLoading={loading}
                error={activeError}
                dealsError={error}
                onRetry={handleRetryActiveGrid}
                onRetryDeals={handleRetryCatalogue}
                categoriesError={categoriesError}
                onRetryCategories={handleRetryCategories}
                onAddToCart={handleAddToCart}
                onExploreProducts={() => handleNavigateSection('products')}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                onAddToCart={handleAddToCart}
                onNavigateToProducts={() => handleNavigateSection('products')}
                onSelectCategoryAndBrowse={handleSelectCategoryAndBrowse}
              />
            }
          />
          <Route
            path="*"
            element={
              <NotFound
                onBrowseProducts={() => handleNavigateSection('products')}
              />
            }
          />
        </Routes>
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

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
