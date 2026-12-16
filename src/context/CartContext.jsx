import { useState, useEffect, useRef, useCallback } from 'react';
import {
  CartContext,
  CART_STORAGE_KEY,
  VALID_COUPON_CODE,
  COUPON_DISCOUNT_RATE,
} from './cartContextObject';

/**
 * Validates and normalizes a single persisted cart item entry.
 * Returns null for malformed entries so corrupted storage data
 * never crashes the application.
 *
 * @param {unknown} item
 * @returns {object|null}
 */
function sanitizeCartItem(item) {
  if (!item || typeof item !== 'object') {
    return null;
  }

  const { id, title, price, image, category, qty } = item;
  const hasValidId =
    (typeof id === 'number' && Number.isFinite(id)) ||
    (typeof id === 'string' && id.trim().length > 0);
  const safeTitle = typeof title === 'string' ? title.trim() : '';
  const safePrice = Number(price);
  const safeQty = Math.floor(Number(qty));

  if (
    !hasValidId ||
    !safeTitle ||
    !Number.isFinite(safePrice) ||
    safePrice < 0 ||
    !Number.isFinite(safeQty) ||
    safeQty <= 0
  ) {
    return null;
  }

  return {
    id,
    title: safeTitle,
    price: safePrice,
    image: typeof image === 'string' ? image : '',
    category:
      typeof category === 'string' && category.trim()
        ? category.trim()
        : 'General',
    qty: safeQty,
  };
}

/**
 * Lazily reads and validates the saved cart from localStorage.
 * Handles unavailable storage and corrupted JSON gracefully.
 *
 * @returns {Array<object>}
 */
function loadCartFromStorage() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!rawValue) {
      return [];
    }

    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const deduplicated = [];
    const indexById = new Map();

    for (const rawItem of parsed) {
      const validItem = sanitizeCartItem(rawItem);
      if (!validItem) {
        continue;
      }

      const existingIndex = indexById.get(validItem.id);
      if (existingIndex !== undefined) {
        deduplicated[existingIndex] = {
          ...deduplicated[existingIndex],
          qty: deduplicated[existingIndex].qty + validItem.qty,
        };
      } else {
        indexById.set(validItem.id, deduplicated.length);
        deduplicated.push(validItem);
      }
    }

    return deduplicated;
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCartFromStorage);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [lastOrder, setLastOrder] = useState(null);

  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      if (cart.length === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      } else {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      }
    } catch {
      // Ignore storage quota or restricted-mode errors gracefully
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message) => {
    if (!message) {
      return;
    }

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }

    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage('');
  }, []);

  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const resetCouponState = useCallback(() => {
    setAppliedCoupon(null);
    setCouponMessage(null);
  }, []);

  const addToCart = useCallback(
    (product, quantityToAdd = 1) => {
      if (!product || product.id === undefined || product.id === null) {
        return;
      }

      const safeQuantity = Math.max(1, Math.floor(Number(quantityToAdd) || 1));

      setCart((prevCart) => {
        const existingItem = prevCart.find((item) => item.id === product.id);
        if (existingItem) {
          return prevCart.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + safeQuantity }
              : item
          );
        }

        return [
          ...prevCart,
          {
            id: product.id,
            title: product.title,
            price: Number(product.price) || 0,
            image: product.thumbnail || product.image || '',
            category: product.category || 'General',
            qty: safeQuantity,
          },
        ];
      });

      showToast(
        safeQuantity > 1
          ? `${safeQuantity} × ${product.title} added to your cart.`
          : `${product.title} added to your cart.`
      );
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (id) => {
      const remaining = cart.filter((item) => item.id !== id);
      setCart((prevCart) => prevCart.filter((item) => item.id !== id));
      if (remaining.length === 0) {
        resetCouponState();
      }
    },
    [cart, resetCouponState]
  );

  const increaseQuantity = useCallback((id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }, []);

  const decreaseQuantity = useCallback(
    (id) => {
      const remaining = cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0);

      setCart((prevCart) =>
        prevCart
          .map((item) =>
            item.id === id ? { ...item, qty: item.qty - 1 } : item
          )
          .filter((item) => item.qty > 0)
      );

      if (remaining.length === 0) {
        resetCouponState();
      }
    },
    [cart, resetCouponState]
  );

  const updateQuantity = useCallback(
    (id, quantity) => {
      const parsedQty = Math.floor(Number(quantity));
      if (!Number.isFinite(parsedQty) || parsedQty <= 0) {
        const remaining = cart.filter((item) => item.id !== id);
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
        if (remaining.length === 0) {
          resetCouponState();
        }
        return;
      }

      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === id ? { ...item, qty: parsedQty } : item
        )
      );
    },
    [cart, resetCouponState]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    resetCouponState();

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      } catch {
        // Ignore storage errors gracefully
      }
    }
  }, [resetCouponState]);

  const applyCoupon = useCallback(
    (rawCode) => {
      const normalizedCode =
        typeof rawCode === 'string' ? rawCode.trim().toUpperCase() : '';

      if (!normalizedCode) {
        const result = {
          ok: false,
          message: 'Please enter a coupon code.',
        };
        setCouponMessage({ type: 'error', text: result.message });
        return result;
      }

      if (cart.length === 0) {
        const result = {
          ok: false,
          message: 'Add items to your cart before applying a coupon.',
        };
        setCouponMessage({ type: 'error', text: result.message });
        return result;
      }

      if (normalizedCode !== VALID_COUPON_CODE) {
        const result = {
          ok: false,
          message: `Invalid coupon code. Use ${VALID_COUPON_CODE} for 10% off.`,
        };
        setCouponMessage({ type: 'error', text: result.message });
        return result;
      }

      if (appliedCoupon === VALID_COUPON_CODE) {
        const result = {
          ok: false,
          message: `Coupon ${VALID_COUPON_CODE} is already applied.`,
        };
        setCouponMessage({ type: 'error', text: result.message });
        return result;
      }

      const result = {
        ok: true,
        message: `Coupon ${VALID_COUPON_CODE} applied! 10% discount unlocked.`,
      };
      setAppliedCoupon(VALID_COUPON_CODE);
      setCouponMessage({ type: 'success', text: result.message });
      showToast(`Coupon ${VALID_COUPON_CODE} applied (10% off).`);
      return result;
    },
    [appliedCoupon, cart.length, showToast]
  );

  const removeCoupon = useCallback(() => {
    resetCouponState();
    showToast('Coupon removed.');
  }, [resetCouponState, showToast]);

  const clearCouponFeedback = useCallback(() => {
    setCouponMessage(null);
  }, []);

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const activeCoupon = cart.length > 0 ? appliedCoupon : null;
  const discount =
    activeCoupon === VALID_COUPON_CODE && subtotal > 0
      ? Math.min(subtotal, Math.round(subtotal * COUPON_DISCOUNT_RATE))
      : 0;
  const totalAmount = Math.max(0, subtotal - discount);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    discount,
    totalAmount,
    appliedCoupon: activeCoupon,
    couponMessage: cart.length > 0 ? couponMessage : null,
    applyCoupon,
    removeCoupon,
    clearCouponFeedback,
    isCartOpen,
    openCart,
    closeCart,
    toastMessage,
    showToast,
    dismissToast,
    lastOrder,
    setLastOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
