import { useState, useRef, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Toast from './components/Toast';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import NotFound from './pages/NotFound';
import { useCart } from './hooks/useCart';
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
  const { closeCart } = useCart();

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
    closeCart();
    handleNavigateSection('products');
  };

  const handleSelectCategoryAndBrowse = (slug) => {
    handleSelectCategory(slug);
    handleNavigateSection('products');
  };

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
      <Header onNavigateSection={handleNavigateSection} />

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
                onExploreProducts={() => handleNavigateSection('products')}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                onNavigateToProducts={() => handleNavigateSection('products')}
                onSelectCategoryAndBrowse={handleSelectCategoryAndBrowse}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <Checkout
                onBrowseProducts={() => handleNavigateSection('products')}
              />
            }
          />
          <Route
            path="/order-confirmation"
            element={
              <OrderConfirmation
                onContinueShopping={() => handleNavigateSection('products')}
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

      <Cart onStartShopping={handleStartShopping} />

      <Toast />
    </div>
  );
}

export default App;
