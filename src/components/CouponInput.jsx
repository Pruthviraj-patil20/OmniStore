import { useState, useId } from 'react';
import { Tag, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import '../styles/CouponInput.css';

function CouponInput({ compact = false }) {
  const inputId = useId();
  const feedbackId = useId();
  const [code, setCode] = useState('');

  const {
    appliedCoupon,
    couponMessage,
    discount,
    applyCoupon,
    removeCoupon,
    clearCouponFeedback,
  } = useCart();

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = applyCoupon(code);
    if (result.ok) {
      setCode('');
    }
  };

  const handleInputChange = (event) => {
    setCode(event.target.value);
    if (couponMessage) {
      clearCouponFeedback();
    }
  };

  return (
    <div className={`coupon-widget ${compact ? 'coupon-widget--compact' : ''}`}>
      {appliedCoupon ? (
        <div className="coupon-applied-card" role="status" aria-live="polite">
          <div className="coupon-applied-info">
            <span className="coupon-applied-icon" aria-hidden="true">
              <CheckCircle2 size={16} strokeWidth={2.2} />
            </span>
            <div className="coupon-applied-text">
              <span className="coupon-applied-code">{appliedCoupon} applied</span>
              <span className="coupon-applied-savings">
                Saving {formatPrice(discount)} (10% off)
              </span>
            </div>
          </div>

          <button
            type="button"
            className="coupon-remove-btn"
            onClick={removeCoupon}
            aria-label={`Remove coupon ${appliedCoupon}`}
          >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>
      ) : (
        <form
          className="coupon-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <label htmlFor={inputId} className="coupon-label">
            <Tag size={14} strokeWidth={2} aria-hidden="true" />
            <span>Have a coupon code?</span>
            <span className="coupon-hint-badge">Try SKILLME10</span>
          </label>

          <div className="coupon-input-row">
            <input
              id={inputId}
              type="text"
              className={`coupon-input ${
                couponMessage?.type === 'error' ? 'is-invalid' : ''
              }`}
              value={code}
              onChange={handleInputChange}
              placeholder="Enter coupon code"
              aria-describedby={couponMessage ? feedbackId : undefined}
              aria-invalid={couponMessage?.type === 'error'}
              autoComplete="off"
            />
            <button type="submit" className="coupon-apply-btn">
              Apply
            </button>
          </div>
        </form>
      )}

      {couponMessage && (
        <p
          id={feedbackId}
          className={`coupon-feedback ${
            couponMessage.type === 'success' ? 'is-success' : 'is-error'
          }`}
          role={couponMessage.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {couponMessage.type === 'success' ? (
            <CheckCircle2 size={14} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
          )}
          <span>{couponMessage.text}</span>
        </p>
      )}
    </div>
  );
}

export default CouponInput;
