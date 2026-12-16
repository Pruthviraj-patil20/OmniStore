import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Home } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { generateOrderId } from '../utils/generateOrderId';
import CheckoutProgress from '../components/CheckoutProgress';
import CheckoutForm from '../components/CheckoutForm';
import OrderSummary from '../components/OrderSummary';
import '../styles/Checkout.css';

function Checkout({ onBrowseProducts }) {
  const navigate = useNavigate();
  const {
    cart,
    totalItems,
    subtotal,
    discount,
    totalAmount,
    appliedCoupon,
    clearCart,
    openCart,
    setLastOrder,
  } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitTimerRef = useRef(null);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => {
      if (submitTimerRef.current) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleValidSubmit = (validatedCustomer) => {
    if (isSubmittingRef.current || cart.length === 0) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    const orderSnapshot = {
      orderId: generateOrderId(),
      orderDate: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: validatedCustomer.fullName,
      items: cart.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
        category: item.category,
        qty: item.qty,
      })),
      totalItems,
      subtotal,
      discount,
      couponCode: appliedCoupon,
      deliveryFee: 0,
      totalAmount,
      isDemo: true,
    };

    submitTimerRef.current = window.setTimeout(() => {
      setLastOrder(orderSnapshot);
      clearCart();
      isSubmittingRef.current = false;
      setIsSubmitting(false);
      navigate('/order-confirmation', {
        state: { order: orderSnapshot },
        replace: true,
      });
    }, 850);
  };

  if (cart.length === 0) {
    return (
      <section className="checkout-page" aria-labelledby="checkout-empty-heading">
        <div className="container">
          <div className="checkout-empty-card">
            <div className="checkout-empty-icon" aria-hidden="true">
              <ShoppingBag size={36} strokeWidth={1.7} />
            </div>
            <h1 id="checkout-empty-heading" className="checkout-empty-title">
              Your cart is empty
            </h1>
            <p className="checkout-empty-description">
              Add at least one product to your cart before proceeding to
              checkout. Your cart items are saved automatically in this browser.
            </p>
            <div className="checkout-empty-actions">
              <button
                type="button"
                className="checkout-primary-btn"
                onClick={onBrowseProducts}
              >
                <ShoppingBag size={17} strokeWidth={2} aria-hidden="true" />
                <span>Browse Products</span>
              </button>
              <Link to="/" className="checkout-secondary-btn">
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
    <section className="checkout-page" aria-labelledby="checkout-page-heading">
      <div className="container">
        <CheckoutProgress currentStep="checkout" />

        <div className="checkout-top-bar">
          <div>
            <button
              type="button"
              className="checkout-back-cart-btn"
              onClick={openCart}
              disabled={isSubmitting}
            >
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              <span>Back to Cart</span>
            </button>
            <h1 id="checkout-page-heading" className="checkout-page-title">
              Checkout
            </h1>
            <p className="checkout-page-subtitle">
              Complete your delivery information to place a demonstration order.
            </p>
          </div>
        </div>

        <div className="checkout-layout">
          <div className="checkout-form-col">
            <CheckoutForm
              formId="checkout-form"
              isSubmitting={isSubmitting}
              isCartEmpty={cart.length === 0}
              onValidSubmit={handleValidSubmit}
            />
          </div>

          <div className="checkout-summary-col">
            <OrderSummary
              formId="checkout-form"
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
