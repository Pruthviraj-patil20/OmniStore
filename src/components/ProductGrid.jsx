import { SearchX } from 'lucide-react';
import ProductCard from './ProductCard';
import LoadingSkeleton from './LoadingSkeleton';
import ErrorState from './ErrorState';
import '../styles/ProductGrid.css';

function ProductGrid({
  id = 'products',
  title = 'Featured Products',
  subtitle = 'Curated everyday products engineered for quality, design, and durability.',
  products = [],
  variant = 'default',
  loading = false,
  error = null,
  onRetry = null,
  skeletonCount = 8,
  onAddToCart,
  toolbar = null,
  onClearFilters = null,
}) {
  const productCountLabel = loading
    ? 'Loading...'
    : `${products.length} ${products.length === 1 ? 'Product' : 'Products'}`;

  return (
    <section
      id={id}
      className={`product-section ${variant === 'deals' ? 'product-section--deals' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-heading-group">
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          <span
            className="product-count"
            aria-label={loading ? 'Loading products' : `Showing ${productCountLabel}`}
          >
            {productCountLabel}
          </span>
        </div>

        {toolbar && <div className="product-toolbar">{toolbar}</div>}

        {loading ? (
          <LoadingSkeleton
            variant="grid"
            count={skeletonCount}
            label={`Loading ${title.toLowerCase()}...`}
          />
        ) : error ? (
          <ErrorState
            title="Unable to Load Products"
            message={error}
            onRetry={onRetry}
          />
        ) : products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="no-products-state">
            <div className="no-products-icon" aria-hidden="true">
              <SearchX size={34} strokeWidth={1.75} />
            </div>
            <h3 className="no-products-title">No products found</h3>
            <p className="no-products-description">
              No products matched your current search or category selection. Try
              clearing your filters to explore all available products.
            </p>
            {onClearFilters && (
              <button
                type="button"
                className="clear-filters-btn"
                onClick={onClearFilters}
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
