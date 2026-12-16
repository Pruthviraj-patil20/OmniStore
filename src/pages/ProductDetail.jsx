import { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
} from 'lucide-react';
import { ApiError, fetchProductById } from '../services/productApi';
import { formatPrice } from '../utils/formatPrice';
import ProductGallery from '../components/ProductGallery';
import StarRating from '../components/StarRating';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import RelatedProducts from '../components/RelatedProducts';
import '../styles/ProductDetail.css';

function formatReviewDate(dateValue) {
  if (!dateValue) {
    return '';
  }
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function ProductDetail({
  onAddToCart,
  onNavigateToProducts,
  onSelectCategoryAndBrowse,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [detailState, setDetailState] = useState({
    loadedId: null,
    product: null,
    error: null,
  });
  const [quantityState, setQuantityState] = useState({
    productId: null,
    value: 1,
  });

  const retryControllerRef = useRef(null);

  const fetchAndStoreProduct = async (productId, signal) => {
    try {
      const data = await fetchProductById(productId, { signal });
      if (!signal.aborted) {
        setDetailState({
          loadedId: productId,
          product: data,
          error: null,
        });
        setQuantityState({ productId, value: 1 });
      }
    } catch (err) {
      if (err.name === 'AbortError' || signal.aborted) {
        return;
      }

      if (err instanceof ApiError && err.code === 'PRODUCT_NOT_FOUND') {
        setDetailState({
          loadedId: productId,
          product: null,
          error: {
            code: 'PRODUCT_NOT_FOUND',
            message:
              'We could not find a product matching this ID. It may have been removed or the link may be incorrect.',
          },
        });
      } else {
        setDetailState({
          loadedId: productId,
          product: null,
          error: {
            code: 'LOAD_ERROR',
            message:
              'Unable to load products. Please check your connection and try again.',
          },
        });
      }
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (retryControllerRef.current) {
      retryControllerRef.current.abort();
      retryControllerRef.current = null;
    }

    const controller = new AbortController();

    fetchProductById(id, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) {
          setDetailState({
            loadedId: id,
            product: data,
            error: null,
          });
          setQuantityState({ productId: id, value: 1 });
        }
      })
      .catch((err) => {
        if (err.name === 'AbortError' || controller.signal.aborted) {
          return;
        }

        if (err instanceof ApiError && err.code === 'PRODUCT_NOT_FOUND') {
          setDetailState({
            loadedId: id,
            product: null,
            error: {
              code: 'PRODUCT_NOT_FOUND',
              message:
                'We could not find a product matching this ID. It may have been removed or the link may be incorrect.',
            },
          });
        } else {
          setDetailState({
            loadedId: id,
            product: null,
            error: {
              code: 'LOAD_ERROR',
              message:
                'Unable to load products. Please check your connection and try again.',
            },
          });
        }
      });

    return () => {
      controller.abort();
    };
  }, [id]);

  useEffect(() => {
    return () => {
      if (retryControllerRef.current) {
        retryControllerRef.current.abort();
      }
    };
  }, []);

  const handleRetry = () => {
    if (retryControllerRef.current) {
      retryControllerRef.current.abort();
    }
    const controller = new AbortController();
    retryControllerRef.current = controller;

    setDetailState({
      loadedId: null,
      product: null,
      error: null,
    });
    fetchAndStoreProduct(id, controller.signal);
  };

  const handleBackToProducts = () => {
    if (onNavigateToProducts) {
      onNavigateToProducts();
    } else {
      navigate('/');
    }
  };

  const loading = detailState.loadedId !== id;
  const product = loading ? null : detailState.product;
  const error = loading ? null : detailState.error;
  const quantity = quantityState.productId === id ? quantityState.value : 1;

  const handleCategoryClick = () => {
    if (product?.categorySlug && onSelectCategoryAndBrowse) {
      onSelectCategoryAndBrowse(product.categorySlug);
    } else {
      handleBackToProducts();
    }
  };

  const maxQuantity = product && product.stock > 0 ? product.stock : 1;

  const handleDecreaseQty = () => {
    setQuantityState((prev) => ({
      productId: id,
      value: Math.max(1, (prev.productId === id ? prev.value : 1) - 1),
    }));
  };

  const handleIncreaseQty = () => {
    setQuantityState((prev) => ({
      productId: id,
      value: Math.min(
        maxQuantity,
        (prev.productId === id ? prev.value : 1) + 1
      ),
    }));
  };

  const handleAddCurrentToCart = () => {
    if (!product || product.stock <= 0) {
      return;
    }
    onAddToCart(product, quantity);
  };

  if (loading) {
    return (
      <section className="product-detail-page">
        <div className="container">
          <LoadingSkeleton
            variant="detail"
            label="Loading product details..."
          />
        </div>
      </section>
    );
  }

  if (error) {
    const isNotFound = error.code === 'PRODUCT_NOT_FOUND';

    return (
      <section className="product-detail-page">
        <div className="container">
          <div className="detail-error-wrap">
            <ErrorState
              variant={isNotFound ? 'not-found' : 'default'}
              title={isNotFound ? 'Product Not Found' : 'Unable to Load Product'}
              message={error.message}
              onRetry={isNotFound ? null : handleRetry}
              secondaryLabel="Back to Products"
              onSecondaryAction={handleBackToProducts}
            />
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return null;
  }

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const hasShippingOrWarranty = Boolean(
    product.shippingInformation ||
      product.warrantyInformation ||
      product.returnPolicy
  );

  const specificationRows = [
    product.brand && { label: 'Brand', value: product.brand },
    { label: 'Category', value: product.category },
    product.sku && { label: 'SKU', value: product.sku },
    { label: 'Availability', value: product.availabilityStatus },
    product.weight !== null && {
      label: 'Weight',
      value: `${product.weight} units`,
    },
    product.dimensions &&
      typeof product.dimensions.width === 'number' &&
      typeof product.dimensions.height === 'number' &&
      typeof product.dimensions.depth === 'number' && {
        label: 'Dimensions (W × H × D)',
        value: `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth}`,
      },
    product.minimumOrderQuantity !== null && {
      label: 'Minimum Order Qty',
      value: `${product.minimumOrderQuantity}`,
    },
  ].filter(Boolean);

  return (
    <section className="product-detail-page">
      <div className="container">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>
          <ChevronRight size={15} aria-hidden="true" className="breadcrumb-sep" />
          <button
            type="button"
            className="breadcrumb-category-btn"
            onClick={handleCategoryClick}
          >
            {product.category}
          </button>
          <ChevronRight size={15} aria-hidden="true" className="breadcrumb-sep" />
          <span className="breadcrumb-current" aria-current="page">
            {product.title}
          </span>
        </nav>

        <div className="detail-main-grid">
          <div className="detail-gallery-col">
            <ProductGallery
              key={product.id}
              images={product.images}
              title={product.title}
              discountBadgePercent={product.discountBadgePercent}
            />
          </div>

          <div className="detail-info-col">
            <div className="detail-badges">
              <button
                type="button"
                className="detail-category-chip"
                onClick={handleCategoryClick}
              >
                {product.category}
              </button>
              {product.brand && (
                <span className="detail-brand-chip">{product.brand}</span>
              )}
            </div>

            <h1 className="detail-title">{product.title}</h1>

            <div className="detail-rating-row">
              <StarRating
                rating={product.rating}
                reviewCount={product.reviews.length}
                size="md"
              />
            </div>

            <div className="detail-price-box">
              <span className="detail-price-current">
                {formatPrice(product.price)}
              </span>

              {product.originalPrice && product.discountBadgePercent >= 1 && (
                <span className="detail-price-original">
                  {formatPrice(product.originalPrice)}
                </span>
              )}

              {product.discountBadgePercent >= 1 && (
                <span className="detail-discount-pill">
                  {product.discountBadgePercent}% OFF
                </span>
              )}
            </div>

            <p className="detail-description">{product.description}</p>

            <div
              className={`detail-stock-status ${
                isOutOfStock
                  ? 'is-out'
                  : isLowStock
                    ? 'is-low'
                    : 'is-in'
              }`}
            >
              {isOutOfStock ? (
                <AlertTriangle size={16} strokeWidth={2} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
              )}
              <span>
                {isOutOfStock
                  ? 'Out of Stock'
                  : isLowStock
                    ? `Low Stock — Only ${product.stock} left`
                    : `${product.availabilityStatus} (${product.stock} available)`}
              </span>
            </div>

            <div className="detail-purchase-bar">
              <div
                className="detail-qty-selector"
                aria-label="Select product quantity"
              >
                <button
                  type="button"
                  className="detail-qty-btn"
                  onClick={handleDecreaseQty}
                  disabled={isOutOfStock || quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} strokeWidth={2.2} aria-hidden="true" />
                </button>
                <span className="detail-qty-value" aria-live="polite">
                  {isOutOfStock ? 0 : quantity}
                </span>
                <button
                  type="button"
                  className="detail-qty-btn"
                  onClick={handleIncreaseQty}
                  disabled={isOutOfStock || quantity >= maxQuantity}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                className="detail-add-cart-btn"
                onClick={handleAddCurrentToCart}
                disabled={isOutOfStock}
              >
                <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" />
                <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
              </button>
            </div>

            <div className="detail-back-row">
              <button
                type="button"
                className="detail-back-btn"
                onClick={handleBackToProducts}
              >
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                <span>Back to Products</span>
              </button>
            </div>
          </div>
        </div>

        <div className="detail-extra-grid">
          <div className="detail-info-card">
            <h2 className="detail-card-heading">Product Specifications</h2>
            <dl className="detail-spec-list">
              {specificationRows.map((row) => (
                <div key={row.label} className="detail-spec-row">
                  <dt className="detail-spec-label">{row.label}</dt>
                  <dd className="detail-spec-value">{row.value}</dd>
                </div>
              ))}
            </dl>

            {product.tags.length > 0 && (
              <div className="detail-tags-wrap">
                <span className="detail-tags-label">Tags</span>
                <div className="detail-tags-list">
                  {product.tags.map((tag) => (
                    <span key={tag} className="detail-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {hasShippingOrWarranty && (
            <div className="detail-info-card">
              <h2 className="detail-card-heading">Shipping &amp; Warranty</h2>
              <ul className="detail-policy-list">
                {product.shippingInformation && (
                  <li className="detail-policy-item">
                    <span className="detail-policy-icon" aria-hidden="true">
                      <Truck size={18} strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="detail-policy-title">Shipping</h3>
                      <p className="detail-policy-text">
                        {product.shippingInformation}
                      </p>
                    </div>
                  </li>
                )}

                {product.warrantyInformation && (
                  <li className="detail-policy-item">
                    <span className="detail-policy-icon" aria-hidden="true">
                      <ShieldCheck size={18} strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="detail-policy-title">Warranty</h3>
                      <p className="detail-policy-text">
                        {product.warrantyInformation}
                      </p>
                    </div>
                  </li>
                )}

                {product.returnPolicy && (
                  <li className="detail-policy-item">
                    <span className="detail-policy-icon" aria-hidden="true">
                      <RotateCcw size={18} strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="detail-policy-title">Returns</h3>
                      <p className="detail-policy-text">
                        {product.returnPolicy}
                      </p>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <section
          className="detail-reviews-section"
          aria-labelledby="customer-reviews-heading"
        >
          <div className="detail-reviews-header">
            <h2 id="customer-reviews-heading" className="detail-card-heading">
              Customer Reviews ({product.reviews.length})
            </h2>
            <StarRating rating={product.rating} size="md" />
          </div>

          {product.reviews.length > 0 ? (
            <div className="detail-reviews-grid">
              {product.reviews.map((review) => {
                const formattedDate = formatReviewDate(review.date);
                return (
                  <article key={review.id} className="review-card">
                    <div className="review-card-top">
                      <div>
                        <h3 className="review-author">{review.reviewerName}</h3>
                        {formattedDate && (
                          <p className="review-date">{formattedDate}</p>
                        )}
                      </div>
                      <StarRating
                        rating={review.rating}
                        size="sm"
                        showValue={false}
                      />
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="reviews-empty-state">
              <MessageSquare size={22} strokeWidth={1.8} aria-hidden="true" />
              <p>No customer reviews have been submitted for this product yet.</p>
            </div>
          )}
        </section>

        <RelatedProducts
          key={product.id}
          categorySlug={product.categorySlug}
          categoryName={product.category}
          currentProductId={product.id}
          onAddToCart={(relatedProduct) => onAddToCart(relatedProduct, 1)}
        />
      </div>
    </section>
  );
}

export default ProductDetail;
