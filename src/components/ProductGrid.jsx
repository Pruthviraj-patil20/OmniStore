import ProductCard from './ProductCard';
import '../styles/ProductGrid.css';

function ProductGrid({
  id = 'products',
  title = 'Featured Products',
  subtitle = 'Curated everyday electronics engineered for performance, design, and durability.',
  products = [],
  variant = 'default',
}) {
  const productCountLabel = `${products.length} ${
    products.length === 1 ? 'Product' : 'Products'
  }`;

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
          <span className="product-count" aria-label={`Showing ${productCountLabel}`}>
            {productCountLabel}
          </span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
