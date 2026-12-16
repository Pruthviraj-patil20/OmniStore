import { Link } from 'react-router-dom';
import { WifiOff, PackageX, RefreshCw, ArrowLeft } from 'lucide-react';
import '../styles/ErrorState.css';

function ErrorState({
  title = 'Something went wrong',
  message = 'Unable to load products. Please check your connection and try again.',
  onRetry = null,
  retryLabel = 'Try Again',
  secondaryTo = null,
  secondaryLabel = 'Back to Products',
  onSecondaryAction = null,
  variant = 'default',
}) {
  const isNotFound = variant === 'not-found';

  if (variant === 'inline') {
    return (
      <div className="error-state-inline" role="alert">
        <span className="error-state-inline-text">{message}</span>
        {onRetry && (
          <button
            type="button"
            className="error-inline-retry-btn"
            onClick={onRetry}
          >
            <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
            <span>{retryLabel}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="error-state-card" role="alert">
      <div
        className={`error-state-icon ${isNotFound ? 'is-not-found' : ''}`}
        aria-hidden="true"
      >
        {isNotFound ? (
          <PackageX size={34} strokeWidth={1.75} />
        ) : (
          <WifiOff size={34} strokeWidth={1.75} />
        )}
      </div>

      <h2 className="error-state-title">{title}</h2>
      <p className="error-state-message">{message}</p>

      <div className="error-state-actions">
        {onRetry && (
          <button
            type="button"
            className="error-retry-btn"
            onClick={onRetry}
          >
            <RefreshCw size={16} strokeWidth={2} aria-hidden="true" />
            <span>{retryLabel}</span>
          </button>
        )}

        {secondaryTo && (
          <Link
            to={secondaryTo}
            className="error-secondary-btn"
            onClick={onSecondaryAction || undefined}
          >
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            <span>{secondaryLabel}</span>
          </Link>
        )}

        {!secondaryTo && onSecondaryAction && (
          <button
            type="button"
            className="error-secondary-btn"
            onClick={onSecondaryAction}
          >
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            <span>{secondaryLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorState;
