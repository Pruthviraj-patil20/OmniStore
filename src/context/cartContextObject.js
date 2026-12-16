import { createContext } from 'react';

export const CART_STORAGE_KEY = 'omnistore_cart';
export const VALID_COUPON_CODE = 'SKILLME10';
export const COUPON_DISCOUNT_RATE = 0.1;

export const CartContext = createContext(null);
