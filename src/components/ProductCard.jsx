import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import {
  FALLBACK_PRODUCT_IMAGE,
  handleImageError,
} from '../utils/imageFallback';
import StarRating from './StarRating';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const {
    id,
    title,
    price,
    originalPrice,
    category,
    thumbnail,
    image,
    rating,
    discountBadgePercent,
    stock,
  } = product;

  const displayImage = thumbnail || image || FALLBACK_PRODUCT_IMAGE;
  const formattedPrice = formatPrice(price);
  const showDiscount = discountBadgePercent >= 5;
  const isOutOfStock = stock <= 0;

  return (
    <article className="product-card">
      <Link
        to={`/product/${id}`}
        className="product-image-link"
        aria-label={`View details for ${title}`}
      >
        <div className="product-image-wrap">
          {showDiscount && (
            <span
              className="product-sale-badge"
              aria-label={`${discountBadgePercent} percent off`}
            >
              -{discountBadgePercent}%
            </span>
          )}
          <img
            src={displayImage}
            alt={title}
            className="product-image"
            loading="lazy"
            onError={handleImageError}
          />
        </div>
      </Link>

      <div className="product-body">
        <span className="product-category">{category}</span>

        <h3 className="product-title">
          <Link to={`/product/${id}`} className="product-title-link">
            {title}
          </Link>
        </h3>

        <div className="product-rating-wrap">
          <StarRating rating={rating} size="sm" />
        </div>

        <div className="product-meta">
          <div className="product-price-group">
            <span className="product-price">{formattedPrice}</span>
            {showDiscount && originalPrice && (
              <span className="product-original-price">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className="add-to-cart-btn"
            onClick={() => addToCart(product, 1)}
            disabled={isOutOfStock}
            aria-label={
              isOutOfStock
                ? `${title} is out of stock`
                : `Add ${title} to cart`
            }
          >
            <ShoppingBag size={16} strokeWidth={2} aria-hidden="true" />
            <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>

          <Link
            to={`/product/${id}`}
            className="view-details-link"
            aria-label={`View details for ${title}`}
          >
            <span>Details</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
