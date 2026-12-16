import { ArrowUp } from 'lucide-react';
import '../styles/Footer.css';

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo" aria-label="OmniStore Home">
              <span className="brand-mark" aria-hidden="true">
                <span className="brand-dot" />
              </span>
              <span className="brand-name">OmniStore</span>
            </a>
            <p className="footer-description">
              Modern electronics, smart wearables, and workspace essentials
              curated for clarity, performance, and everyday reliability.
            </p>
          </div>

          <div className="footer-links-group">
            <h3 className="footer-heading">Navigation</h3>
            <nav aria-label="Footer Navigation">
              <ul className="footer-nav-list">
                <li>
                  <a href="#home" className="footer-link">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#products" className="footer-link">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#deals" className="footer-link">
                    Deals
                  </a>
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
          <p className="footer-copy">Copyright &copy; 2026 OmniStore. All rights reserved.</p>
          <p className="footer-author">Developed by Pruthviraj Patil</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
