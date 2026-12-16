import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import '../styles/Footer.css';

function Footer({ onNavigateSection }) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-logo"
              aria-label="OmniStore Home"
              onClick={() => onNavigateSection?.('top')}
            >
              <span className="brand-mark" aria-hidden="true">
                <span className="brand-dot" />
              </span>
              <span className="brand-name">OmniStore</span>
            </Link>
            <p className="footer-description">
              Curated lifestyle goods, modern electronics, home accents, and
              everyday essentials built for clarity and reliability.
            </p>
          </div>

          <div className="footer-links-group">
            <h3 className="footer-heading">Navigation</h3>
            <nav aria-label="Footer Navigation">
              <ul className="footer-nav-list">
                <li>
                  <Link
                    to="/"
                    className="footer-link"
                    onClick={() => onNavigateSection?.('top')}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link footer-link-btn"
                    onClick={() => onNavigateSection?.('products')}
                  >
                    Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link footer-link-btn"
                    onClick={() => onNavigateSection?.('deals')}
                  >
                    Deals
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          <div className="footer-action">
            <button
              type="button"
              className="back-to-top-btn"
              onClick={handleScrollToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            Copyright &copy; 2026 OmniStore. All rights reserved.
          </p>
          <p className="footer-author">Developed by Pruthviraj Patil</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
