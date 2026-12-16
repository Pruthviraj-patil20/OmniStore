import { useId } from 'react';
import '../styles/StarRating.css';

function StarIcon({ fillPercentage, gradientId, iconSize }) {
  const clamped = Math.max(0, Math.min(100, fillPercentage));

  return (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 24 24"
      fill="none"
      className="star-rating-icon"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset={`${clamped}%`} stopColor="#F59E0B" />
          <stop offset={`${clamped}%`} stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5L14.93 8.44L21.48 9.39L16.74 14.01L17.86 20.53L12 17.45L6.14 20.53L7.26 14.01L2.52 9.39L9.07 8.44L12 2.5Z"
        fill={`url(#${gradientId})`}
        stroke={clamped > 0 ? '#D97706' : '#CBD5E1'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRating({
  rating = 0,
  reviewCount = null,
  size = 'sm',
  showValue = true,
}) {
  const uid = useId();
  const safeRating =
    typeof rating === 'number' && Number.isFinite(rating)
      ? Math.max(0, Math.min(5, rating))
      : 0;
  const iconSize = size === 'md' ? 18 : 15;

  return (
    <div
      className={`star-rating star-rating--${size}`}
      aria-label={`Rated ${safeRating.toFixed(1)} out of 5 stars${
        typeof reviewCount === 'number' ? `, ${reviewCount} reviews` : ''
      }`}
    >
      <div className="star-rating-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => {
          const remaining = safeRating - index;
          const fillPercentage =
            remaining >= 1 ? 100 : remaining > 0 ? Math.round(remaining * 100) : 0;

          return (
            <StarIcon
              key={index}
              fillPercentage={fillPercentage}
              gradientId={`${uid}-star-${index}`}
              iconSize={iconSize}
            />
          );
        })}
      </div>

      {showValue && (
        <span className="star-rating-value">{safeRating.toFixed(1)}</span>
      )}

      {typeof reviewCount === 'number' && (
        <span className="star-rating-count">
          ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  );
}

export default StarRating;
