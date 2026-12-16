import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, X, Trash2, ArrowRight, Lock } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import CartItem from './CartItem';
import CouponInput from './CouponInput';
import '../styles/Cart.css';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Cart({ onStartShopping }) {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    cart,
    totalItems,
    subtotal,
    discount,
    totalAmount,
    appliedCoupon,
    clearCart,
    isCartOpen: isOpen,
    closeCart: onClose,
  } = useCart();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      previousFocusRef.current = document.activeElement;

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const frameId = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
          return;
        }

        if (event.key === 'Tab' && drawerRef.current) {
          const focusable = Array.from(
            drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
          );
          if (focusable.length === 0) {
            event.preventDefault();
            return;
          }

          const firstElement = focusable[0];
          const lastElement = focusable[focusable.length - 1];

          if (event.shiftKey) {
            if (
              document.activeElement === firstElement ||
              !drawerRef.current.contains(document.activeElement)
            ) {
              event.preventDefault();
              lastElement.focus();
            }
          } else if (
            document.activeElement === lastElement ||
            !drawerRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const previousElement = previousFocusRef.current;
      if (previousElement && typeof previousElement.focus === 'function') {
        previousElement.focus({ preventScroll: true });
      }
    }
  }, [isOpen, onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      return;
    }
    onClose();
    navigate('/checkout');
  };

  return (
    <div
      className={`cart-overlay ${isOpen ? 'is-open' : ''}`}
      onClick={handleBackdropClick}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <aside
        ref={drawerRef}
        className={`cart-drawer ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        tabIndex={-1}
      >
        <div className="cart-header">
          <div className="cart-header-title-group">
            <span className="cart-header-icon" aria-hidden="true">
              <ShoppingBag size={20} strokeWidth={2} />
            </span>
            <h2 id="cart-drawer-title" className="cart-title">
              Shopping Cart
            </h2>
            <span className="cart-header-count">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="cart-close-btn"
            onClick={onClose}
            aria-label="Close shopping cart"
          >
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon" aria-hidden="true">
              <ShoppingBag size={36} strokeWidth={1.7} />
            </div>
            <h3 className="cart-empty-title">Your cart is empty</h3>
            <p className="cart-empty-description">
              Looks like you haven&apos;t added anything yet.
            </p>
            <div className="cart-empty-actions">
              <button
                type="button"
                className="cart-start-btn"
                onClick={onStartShopping}
              >
                <span>Start Shopping</span>
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="cart-checkout-btn cart-checkout-btn--disabled"
                disabled
                aria-disabled="true"
              >
                <Lock size={15} strokeWidth={2} aria-hidden="true" />
                <span>Proceed to Checkout</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="cart-body">
              <ul className="cart-items-list">
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </ul>
            </div>

            <div className="cart-footer">
              <div className="cart-coupon-wrap">
                <CouponInput compact />
              </div>

              <div className="cart-summary">
                <div className="cart-summary-row">
                  <span>Total Quantity</span>
                  <span className="cart-summary-value">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span className="cart-summary-value">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="cart-summary-row">
                  <span>
                    Discount{appliedCoupon ? ` (${appliedCoupon})` : ''}
                  </span>
                  <span
                    className={`cart-summary-value ${
                      discount > 0 ? 'cart-summary-discount' : ''
                    }`}
                  >
                    {discount > 0 ? `-${formatPrice(discount)}` : formatPrice(0)}
                  </span>
                </div>
                <div className="cart-summary-row cart-summary-total">
                  <span>Total Amount</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <div className="cart-footer-actions">
                <button
                  type="button"
                  className="cart-checkout-btn"
                  onClick={handleProceedToCheckout}
                  disabled={cart.length === 0}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
                </button>

                <div className="cart-secondary-actions">
                  <button
                    type="button"
                    className="cart-continue-btn"
                    onClick={onClose}
                  >
                    Continue Shopping
                  </button>
                  <button
                    type="button"
                    className="cart-clear-btn"
                    onClick={clearCart}
                  >
                    <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
                    <span>Clear Cart</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default Cart;
