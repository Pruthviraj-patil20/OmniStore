import { PackageCheck, Loader2, ShieldCheck } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import {
  FALLBACK_PRODUCT_IMAGE,
  handleImageError,
} from '../utils/imageFallback';
import CouponInput from './CouponInput';
import '../styles/OrderSummary.css';

function OrderSummary({
  formId = 'checkout-form',
  isSubmitting = false,
}) {
  const {
    cart,
    totalItems,
    subtotal,
    discount,
    totalAmount,
    appliedCoupon,
  } = useCart();

  return (
    <aside className="order-summary-card" aria-label="Order summary">
      <div className="order-summary-header">
        <div className="order-summary-title-group">
          <h2 className="order-summary-title">Order Summary</h2>
          <span className="order-summary-count">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      <ul className="order-summary-items">
        {cart.map((item) => {
          const itemSubtotal = item.price * item.qty;
          return (
            <li key={item.id} className="order-summary-item">
              <div className="summary-item-thumb">
                <img
                  src={item.image || FALLBACK_PRODUCT_IMAGE}
                  alt={item.title}
                  className="summary-item-image"
                  onError={handleImageError}
                />
              </div>

              <div className="summary-item-details">
                <p className="summary-item-name">{item.title}</p>
                <div className="summary-item-meta">
                  <span>Qty: {item.qty}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{formatPrice(item.price)} each</span>
                </div>
              </div>

              <span className="summary-item-subtotal">
                {formatPrice(itemSubtotal)}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="order-summary-coupon">
        <CouponInput />
      </div>

      <div className="order-summary-breakdown">
        <div className="summary-breakdown-row">
          <span>Items ({totalItems})</span>
          <span className="summary-breakdown-val">{formatPrice(subtotal)}</span>
        </div>

        <div className="summary-breakdown-row">
          <span>Subtotal</span>
          <span className="summary-breakdown-val">{formatPrice(subtotal)}</span>
        </div>

        <div className="summary-breakdown-row">
          <span>
            Coupon Discount{appliedCoupon ? ` (${appliedCoupon})` : ''}
          </span>
          <span
            className={`summary-breakdown-val ${
              discount > 0 ? 'is-discount' : ''
            }`}
          >
            {discount > 0 ? `-${formatPrice(discount)}` : formatPrice(0)}
          </span>
        </div>

        <div className="summary-breakdown-row">
          <span>Delivery Charges</span>
          <span className="summary-breakdown-val is-free">Free</span>
        </div>

        <div className="summary-breakdown-total">
          <span>Total Payable</span>
          <span>{formatPrice(totalAmount)}</span>
        </div>
      </div>

      <button
        type="submit"
        form={formId}
        className="place-order-btn"
        disabled={isSubmitting || cart.length === 0}
      >
        {isSubmitting ? (
          <>
            <Loader2
              size={18}
              strokeWidth={2.2}
              className="place-order-spinner"
              aria-hidden="true"
            />
            <span>Processing Demo Order...</span>
          </>
        ) : (
          <>
            <PackageCheck size={18} strokeWidth={2} aria-hidden="true" />
            <span>Place Order</span>
          </>
        )}
      </button>

      <p className="order-summary-note">
        <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
        <span>Demo order only. No real payment is processed.</span>
      </p>
    </aside>
  );
}

export default OrderSummary;
