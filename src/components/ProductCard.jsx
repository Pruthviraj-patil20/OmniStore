import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const { title, price, category, image, onSale } = product;

  const formattedPrice = price.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {onSale && (
          <span className="product-sale-badge" aria-label="On Sale">
            Sale
          </span>
        )}
        <img
          src={image}
          alt={title}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="product-body">
        <span className="product-category">{category}</span>
        <h3 className="product-title">{title}</h3>
        <div className="product-meta">
          <span className="product-price">{formattedPrice}</span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
