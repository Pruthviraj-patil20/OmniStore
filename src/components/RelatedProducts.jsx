import { useState, useEffect } from 'react';
import { fetchRelatedProducts } from '../services/productApi';
import ProductCard from './ProductCard';
import LoadingSkeleton from './LoadingSkeleton';
import '../styles/RelatedProducts.css';

function RelatedProducts({
  categorySlug,
  categoryName,
  currentProductId,
  onAddToCart,
}) {
  const [relatedState, setRelatedState] = useState({
    requestKey: null,
    items: [],
  });

  const activeKey = categorySlug
    ? `${categorySlug}:${currentProductId}`
    : null;

  useEffect(() => {
    if (!categorySlug) {
      return;
    }

    const controller = new AbortController();
    const requestKey = `${categorySlug}:${currentProductId}`;

    fetchRelatedProducts(categorySlug, currentProductId, 4, {
      signal: controller.signal,
    })
      .then((items) => {
        if (!controller.signal.aborted) {
          setRelatedState({ requestKey, items });
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError' && !controller.signal.aborted) {
          setRelatedState({ requestKey, items: [] });
        }
      });

    return () => controller.abort();
  }, [categorySlug, currentProductId]);

  if (!activeKey) {
    return null;
  }

  const loading = relatedState.requestKey !== activeKey;
  const related = loading ? [] : relatedState.items;

  if (!loading && related.length === 0) {
    return null;
  }

  return (
    <section
      className="related-products-section"
      aria-labelledby="related-products-heading"
    >
      <div className="related-products-header">
        <div>
          <h2 id="related-products-heading" className="related-products-title">
            Related Products
          </h2>
          <p className="related-products-subtitle">
            More picks from {categoryName || 'this category'}
          </p>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton
          variant="grid"
          count={4}
          label="Loading related products..."
        />
      ) : (
        <div className="product-grid">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default RelatedProducts;
