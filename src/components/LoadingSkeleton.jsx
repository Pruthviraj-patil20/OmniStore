import '../styles/LoadingSkeleton.css';

function ProductCardSkeleton() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-image skeleton-shimmer" />
      <div className="skeleton-card-body">
        <div className="skeleton-line skeleton-line--xs skeleton-shimmer" />
        <div className="skeleton-line skeleton-line--lg skeleton-shimmer" />
        <div className="skeleton-line skeleton-line--md skeleton-shimmer" />
        <div className="skeleton-rating-row">
          <div className="skeleton-line skeleton-line--sm skeleton-shimmer" />
        </div>
        <div className="skeleton-price-row">
          <div className="skeleton-line skeleton-line--price skeleton-shimmer" />
        </div>
        <div className="skeleton-actions-row">
          <div className="skeleton-btn skeleton-shimmer" />
          <div className="skeleton-btn skeleton-btn--secondary skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="detail-skeleton-layout" aria-hidden="true">
      <div className="detail-skeleton-breadcrumb skeleton-shimmer" />
      <div className="detail-skeleton-grid">
        <div className="detail-skeleton-gallery">
          <div className="detail-skeleton-main-img skeleton-shimmer" />
          <div className="detail-skeleton-thumbs">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="detail-skeleton-thumb skeleton-shimmer"
              />
            ))}
          </div>
        </div>

        <div className="detail-skeleton-info">
          <div className="skeleton-line skeleton-line--sm skeleton-shimmer" />
          <div className="detail-skeleton-title skeleton-shimmer" />
          <div className="detail-skeleton-title detail-skeleton-title--short skeleton-shimmer" />
          <div className="skeleton-line skeleton-line--md skeleton-shimmer" />
          <div className="detail-skeleton-price skeleton-shimmer" />
          <div className="detail-skeleton-desc">
            <div className="skeleton-line skeleton-shimmer" />
            <div className="skeleton-line skeleton-shimmer" />
            <div className="skeleton-line skeleton-line--lg skeleton-shimmer" />
          </div>
          <div className="skeleton-line skeleton-line--sm skeleton-shimmer" />
          <div className="detail-skeleton-buttons">
            <div className="detail-skeleton-qty skeleton-shimmer" />
            <div className="detail-skeleton-cta skeleton-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton({
  variant = 'grid',
  count = 8,
  label = 'Loading products...',
}) {
  return (
    <div
      className="loading-skeleton-region"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">{label}</span>

      {variant === 'detail' ? (
        <ProductDetailSkeleton />
      ) : (
        <div className="product-grid">
          {Array.from({ length: count }, (_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      )}
    </div>
  );
}

export default LoadingSkeleton;
