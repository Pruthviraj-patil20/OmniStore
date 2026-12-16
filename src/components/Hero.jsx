import { ArrowRight } from 'lucide-react';
import '../styles/Hero.css';

function Hero({ onExploreProducts }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-label">Curated Modern Collection</span>
          <h1 className="hero-title">Upgrade Your Everyday.</h1>
          <p className="hero-description">
            Discover curated lifestyle goods, smart accessories, tech
            essentials, and everyday favorites designed for modern living.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="hero-cta"
              onClick={onExploreProducts}
            >
              <span>Explore Products</span>
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-showcase">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-headphones.jpg`}
              alt="OmniStore featured studio wireless headphones"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
