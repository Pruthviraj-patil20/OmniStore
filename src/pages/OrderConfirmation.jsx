import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Check,
  ShoppingBag,
  Home,
  PackageCheck,
  ShieldCheck,
  Calendar,
  Hash,
  Layers,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import {
  FALLBACK_PRODUCT_IMAGE,
  handleImageError,
} from '../utils/imageFallback';
import CheckoutProgress from '../components/CheckoutProgress';
import '../styles/OrderConfirmation.css';

function OrderConfirmation({ onContinueShopping }) {
  const location = useLocation();
  const { lastOrder } = useCart();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const candidateOrder = location.state?.order || lastOrder;
  const order =
    candidateOrder &&
    typeof candidateOrder === 'object' &&
    typeof candidateOrder.orderId === 'string' &&
    Array.isArray(candidateOrder.items) &&
    candidateOrder.items.length > 0
      ? candidateOrder
      : null;

  if (!order) {
    return (
      <section
        className="confirmation-page"
        aria-labelledby="no-order-heading"
      >
        <div className="container">
          <div className="confirmation-empty-card">
            <div className="confirmation-empty-icon" aria-hidden="true">
              <PackageCheck size={36} strokeWidth={1.7} />
            </div>
            <h1 id="no-order-heading" className="confirmation-empty-title">
              No Order Found
            </h1>
            <p className="confirmation-empty-description">
              No completed demonstration order was found for this session. Add
              items to your cart and complete checkout to view an order
              confirmation.
            </p>
            <div className="confirmation-actions">
              <button
                type="button"
                className="confirmation-primary-btn"
                onClick={onContinueShopping}
              >
                <ShoppingBag size={17} strokeWidth={2} aria-hidden="true" />
                <span>Continue Shopping</span>
              </button>
              <Link to="/" className="confirmation-secondary-btn">
                <Home size={17} strokeWidth={2} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="confirmation-page"
      aria-labelledby="order-confirmation-heading"
    >
      <div className="container">
        <CheckoutProgress currentStep="confirmation" />

        <div className="confirmation-card">
          <div className="confirmation-success-badge" aria-hidden="true">
            <div className="confirmation-check-ring">
              <Check size={34} strokeWidth={3} />
            </div>
          </div>

          <span className="confirmation-demo-pill">Demonstration Order</span>

          <h1
            id="order-confirmation-heading"
            className="confirmation-title"
          >
            Order Placed Successfully
          </h1>

          <p className="confirmation-subtitle">
            Thank you{order.customerName ? `, ${order.customerName}` : ''}! Your
            order has been confirmed and your shopping cart has been cleared.
          </p>

          <div className="confirmation-meta-grid">
            <div className="confirmation-meta-item">
              <span className="meta-label">
                <Hash size={14} strokeWidth={2} aria-hidden="true" />
                <span>Demo Order ID</span>
              </span>
              <span className="meta-value meta-value--mono">{order.orderId}</span>
            </div>

            <div className="confirmation-meta-item">
              <span className="meta-label">
                <Calendar size={14} strokeWidth={2} aria-hidden="true" />
                <span>Order Date</span>
              </span>
              <span className="meta-value">{order.orderDate}</span>
            </div>

            <div className="confirmation-meta-item">
              <span className="meta-label">
                <Layers size={14} strokeWidth={2} aria-hidden="true" />
                <span>Total Quantity</span>
              </span>
              <span className="meta-value">
                {order.totalItems} {order.totalItems === 1 ? 'item' : 'items'}
              </span>
            </div>

            <div className="confirmation-meta-item">
              <span className="meta-label">
                <PackageCheck size={14} strokeWidth={2} aria-hidden="true" />
                <span>Final Amount</span>
              </span>
              <span className="meta-value meta-value--highlight">
                {formatPrice(order.totalAmount)}
              </span>
            </div>
          </div>

          <div className="confirmation-items-section">
            <h2 className="confirmation-section-heading">
              Ordered Products Summary
            </h2>
            <ul className="confirmation-items-list">
              {order.items.map((item) => (
                <li key={item.id} className="confirmation-item-row">
                  <div className="confirmation-item-thumb">
                    <img
                      src={item.image || FALLBACK_PRODUCT_IMAGE}
                      alt={item.title}
                      className="confirmation-item-img"
                      onError={handleImageError}
                    />
                  </div>
                  <div className="confirmation-item-info">
                    <p className="confirmation-item-title">{item.title}</p>
                    <p className="confirmation-item-meta">
                      Qty: {item.qty} &times; {formatPrice(item.price)}
                    </p>
                  </div>
                  <span className="confirmation-item-total">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="confirmation-totals">
            <div className="confirmation-total-row">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="confirmation-total-row">
              <span>
                Discount{order.couponCode ? ` (${order.couponCode})` : ''}
              </span>
              <span className={order.discount > 0 ? 'is-discount' : ''}>
                {order.discount > 0
                  ? `-${formatPrice(order.discount)}`
                  : formatPrice(0)}
              </span>
            </div>
            <div className="confirmation-total-row">
              <span>Delivery Charges</span>
              <span className="is-free">Free</span>
            </div>
            <div className="confirmation-total-final">
              <span>Final Amount</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          <div className="confirmation-disclaimer" role="note">
            <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" />
            <p>
              This is a demonstration order. No real payment has been processed.
            </p>
          </div>

          <div className="confirmation-actions">
            <button
              type="button"
              className="confirmation-primary-btn"
              onClick={onContinueShopping}
            >
              <ShoppingBag size={17} strokeWidth={2} aria-hidden="true" />
              <span>Continue Shopping</span>
            </button>

            <Link to="/" className="confirmation-secondary-btn">
              <Home size={17} strokeWidth={2} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderConfirmation;
