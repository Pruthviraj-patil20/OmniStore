import { ArrowRight } from 'lucide-react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-label">Premium Tech Collection</span>
          <h1 className="hero-title">Upgrade Your Everyday.</h1>
          <p className="hero-description">
            Discover premium technology, smart accessories and everyday
            essentials designed for modern living.
          </p>
          <div className="hero-actions">
            <a href="#products" className="hero-cta">
              <span>Explore Products</span>
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-showcase">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-headphones.jpg`}
              alt="Premium wireless noise-cancelling studio headphones"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
