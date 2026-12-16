import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import '../styles/Home.css';

function Home({
  filteredProducts,
  dealProducts,
  totalActiveCount,
  categories,
  selectedCategory,
  onSelectCategory,
  search,
  onSearchChange,
  onClearSearch,
  onClearFilters,
  loading,
  dealsLoading,
  error,
  dealsError,
  onRetry,
  onRetryDeals,
  categoriesError,
  onRetryCategories,
  onAddToCart,
  onExploreProducts,
}) {
  const location = useLocation();

  useEffect(() => {
    const scrollToId = location.state?.scrollTo;
    if (!scrollToId) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      if (scrollToId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(scrollToId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [location.state]);

  return (
    <div className="home-page">
      <Hero onExploreProducts={onExploreProducts} />

      <ProductGrid
        id="products"
        title="Featured Products"
        subtitle="Thoughtfully curated products across beauty, home, tech, and everyday essentials."
        products={filteredProducts}
        loading={loading}
        error={error}
        onRetry={onRetry}
        onAddToCart={(product) => onAddToCart(product, 1)}
        onClearFilters={onClearFilters}
        toolbar={
          <>
            <SearchBar
              value={search}
              onChange={onSearchChange}
              onClear={onClearSearch}
              resultsCount={filteredProducts.length}
              totalCount={totalActiveCount}
            />
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={onSelectCategory}
              error={categoriesError}
              onRetry={onRetryCategories}
            />
          </>
        }
      />

      <ProductGrid
        id="deals"
        title="Top Deals"
        subtitle="Limited-time savings on our highest-discounted products across the store."
        products={dealProducts}
        variant="deals"
        loading={dealsLoading}
        error={dealsError}
        onRetry={onRetryDeals}
        skeletonCount={4}
        onAddToCart={(product) => onAddToCart(product, 1)}
      />
    </div>
  );
}

export default Home;
