import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const StarRating = ({ rating }) => {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= Math.round(rating) ? 'star' : 'star-empty'}>★</span>
      ))}
      <span className="rating-num">{rating?.toFixed(1)}</span>
    </div>
  );
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-img-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="product-img"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Product'; }}
        />
        {product.stock === 0 && <div className="out-of-stock-badge">Out of Stock</div>}
        <div className="product-category-tag">{product.category}</div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <StarRating rating={product.rating} />
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Unavailable' : '+ Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
}
