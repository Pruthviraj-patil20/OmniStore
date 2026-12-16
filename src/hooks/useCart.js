import { useContext } from 'react';
import { CartContext } from '../context/cartContextObject';

/**
 * Custom hook to access OmniStore's global cart state and actions.
 *
 * @returns {object}
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return context;
}
