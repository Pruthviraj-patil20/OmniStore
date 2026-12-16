import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import '../styles/Header.css';

const NAV_ITEMS = [
  { label: 'Home', target: 'top' },
  { label: 'Products', target: 'products' },
  { label: 'Deals', target: 'deals' },
];

function Header({ onNavigateSection }) {
  const { totalItems: cartCount, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBadgeAnimating, setIsBadgeAnimating] = useState(false);
  const prevCartCountRef = useRef(cartCount);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (prevCartCountRef.current !== cartCount) {
      prevCartCountRef.current = cartCount;
      setIsBadgeAnimating(true);

      const timer = window.setTimeout(() => {
        setIsBadgeAnimating(false);
      }, 320);

      return () => window.clearTimeout(timer);
    }
  }, [cartCount]);

  const handleNavClick = (target) => {
    setIsMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(target);
    }
  };

  const handleCartClick = () => {
    setIsMenuOpen(false);
    openCart();
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          to="/"
          className="brand-logo"
          aria-label="OmniStore Home"
          onClick={() => handleNavClick('top')}
        >
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-dot" />
          </span>
          <span className="brand-name">OmniStore</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.target}>
                {item.target === 'top' ? (
                  <Link
                    to="/"
                    className="nav-link"
                    onClick={() => handleNavClick('top')}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="nav-link nav-link-btn"
                    onClick={() => handleNavClick(item.target)}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cart-button"
            onClick={handleCartClick}
            aria-label={`Open shopping cart with ${cartCount} ${
              cartCount === 1 ? 'item' : 'items'
            }`}
          >
            <ShoppingBag size={20} strokeWidth={1.9} aria-hidden="true" />
            <span
              className={`cart-badge ${isBadgeAnimating ? 'is-bumping' : ''}`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X size={22} strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${isMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile Navigation"
        hidden={!isMenuOpen}
      >
        <div className="container">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.target}>
                {item.target === 'top' ? (
                  <Link
                    to="/"
                    className="mobile-nav-link"
                    onClick={() => handleNavClick('top')}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="mobile-nav-link mobile-nav-link-btn"
                    onClick={() => handleNavClick(item.target)}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
