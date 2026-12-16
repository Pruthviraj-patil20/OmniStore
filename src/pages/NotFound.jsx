import { Link } from 'react-router-dom';
import { Compass, Home, ShoppingBag } from 'lucide-react';
import '../styles/NotFound.css';

function NotFound({ onBrowseProducts }) {
  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <div className="container">
        <div className="not-found-card">
          <div className="not-found-icon" aria-hidden="true">
            <Compass size={42} strokeWidth={1.65} />
          </div>

          <p className="not-found-code">404</p>
          <h1 id="not-found-heading" className="not-found-title">
            Page Not Found
          </h1>
          <p className="not-found-description">
            The page you are looking for does not exist or may have been moved.
            Return to the storefront or explore our latest products.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="not-found-primary-btn">
              <Home size={17} strokeWidth={2} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <button
              type="button"
              className="not-found-secondary-btn"
              onClick={onBrowseProducts}
            >
              <ShoppingBag size={17} strokeWidth={2} aria-hidden="true" />
              <span>Browse Products</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
