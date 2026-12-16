import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import products from './data/products';
import './App.css';

function App() {
  const dealProducts = products.filter((product) => product.onSale);

  return (
    <div className="app-shell">
      <Header cartCount={0} />
      <main className="app-main">
        <Hero />
        <ProductGrid
          id="products"
          title="Featured Products"
          subtitle="Thoughtfully curated electronics and smart essentials designed for modern living."
          products={products}
        />
        <ProductGrid
          id="deals"
          title="Top Deals"
          subtitle="Limited-time offers on our most sought-after audio, display, and mobile hardware."
          products={dealProducts}
          variant="deals"
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
