import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import '../styles/Toast.css';

function Toast() {
  const { toastMessage: message, dismissToast: onDismiss } = useCart();

  if (!message) {
    return null;
  }

  return (
    <div
      className="toast-container"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="toast-card">
        <span className="toast-icon" aria-hidden="true">
          <CheckCircle2 size={18} strokeWidth={2.2} />
        </span>
        <p className="toast-message">{message}</p>
        <button
          type="button"
          className="toast-close"
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          <X size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default Toast;
