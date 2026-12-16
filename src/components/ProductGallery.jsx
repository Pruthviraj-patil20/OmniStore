import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import {
  FALLBACK_PRODUCT_IMAGE,
  handleImageError,
} from '../utils/imageFallback';
import '../styles/ProductGallery.css';

function ProductGallery({
  images = [],
  title = 'Product',
  discountBadgePercent = 0,
}) {
  const safeImages =
    Array.isArray(images) && images.length > 0
      ? images
      : [FALLBACK_PRODUCT_IMAGE];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const boundedIndex =
    activeIndex >= 0 && activeIndex < safeImages.length ? activeIndex : 0;
  const currentImage = safeImages[boundedIndex] || safeImages[0];

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  return (
    <div className="product-gallery">
      <div
        className={`gallery-main-frame ${isZoomed ? 'is-zoomed' : ''}`}
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => {
          setIsZoomed(false);
          setZoomOrigin({ x: 50, y: 50 });
        }}
        onMouseMove={handleMouseMove}
      >
        {discountBadgePercent >= 1 && (
          <span className="gallery-discount-badge">
            -{discountBadgePercent}% OFF
          </span>
        )}

        <span className="gallery-zoom-hint" aria-hidden="true">
          <ZoomIn size={15} strokeWidth={2} />
          <span>Hover to zoom</span>
        </span>

        <img
          key={currentImage}
          src={currentImage}
          alt={`${title} - view ${boundedIndex + 1} of ${safeImages.length}`}
          className="gallery-main-image"
          style={{
            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
          }}
          onError={handleImageError}
        />
      </div>

      {safeImages.length > 1 && (
        <div
          className="gallery-thumbnails"
          role="group"
          aria-label={`Product image gallery for ${title}`}
        >
          {safeImages.map((imageUrl, index) => {
            const isActive = index === boundedIndex;

            return (
              <button
                key={`${imageUrl}-${index}`}
                type="button"
                className={`gallery-thumb-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1} of ${safeImages.length}`}
                aria-pressed={isActive}
              >
                <img
                  src={imageUrl}
                  alt={`${title} thumbnail ${index + 1}`}
                  className="gallery-thumb-image"
                  loading="lazy"
                  onError={handleImageError}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
