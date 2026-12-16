import { Minus, Plus, Trash2 } from 'lucide-react';
import '../styles/CartItem.css';

const formatINR = (amount) =>
  amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { id, title, price, image, category, qty } = item;
  const itemSubtotal = price * qty;

  return (
    <li className="cart-item">
      <div className="cart-item-thumb">
        <img src={image} alt={title} className="cart-item-image" />
      </div>

      <div className="cart-item-content">
        <div className="cart-item-top">
          <div className="cart-item-info">
            <span className="cart-item-category">{category}</span>
            <h3 className="cart-item-title">{title}</h3>
            <p className="cart-item-unit-price">{formatINR(price)} each</p>
          </div>

          <button
            type="button"
            className="cart-item-remove"
            onClick={() => onRemove(id)}
            aria-label={`Remove ${title} from cart`}
            title="Remove item"
          >
            <Trash2 size={16} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-item-bottom">
          <div className="qty-control" aria-label={`Quantity for ${title}`}>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onDecrease(id)}
              aria-label={`Decrease quantity of ${title}`}
            >
              <Minus size={14} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <span className="qty-value" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onIncrease(id)}
              aria-label={`Increase quantity of ${title}`}
            >
              <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <span className="cart-item-subtotal">{formatINR(itemSubtotal)}</span>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
