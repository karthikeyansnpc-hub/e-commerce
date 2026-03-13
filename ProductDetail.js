import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../services/api';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import Footer from '../components/Footer';
import './ProductDetail.css';

const StarRating = ({ rating }) => (
  <div className="stars-lg">
    {[1,2,3,4,5].map((s) => (
      <span key={s} className={s <= Math.round(rating) ? 'star' : 'star-empty'}>★</span>
    ))}
    <span className="rating-text">{rating?.toFixed(1)} out of 5</span>
  </div>
);

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await productService.getById(id);
        setProduct(data);
      } catch {
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const inCart = cartItems.find((i) => i._id === id);

  const handleAddToCart = () => {
    if (!product || product.stock === 0) return;
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <Loader text="Loading product..." />;
  if (error) return (
    <div className="container page-content">
      <div className="empty-state">
        <div className="icon">😕</div>
        <h3>{error}</h3>
        <Link to="/products" className="btn btn-primary" style={{marginTop: 16}}>Back to Products</Link>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-content">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> › <Link to="/products">Products</Link> › <span>{product.category}</span> › <span className="bc-current">{product.title}</span>
          </div>

          <div className="detail-layout">
            {/* Image */}
            <div className="detail-image-wrap">
              <img
                src={product.image}
                alt={product.title}
                className="detail-image"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/600x450?text=Product'; }}
              />
              <div className="detail-category-badge">{product.category}</div>
            </div>

            {/* Info */}
            <div className="detail-info">
              <h1 className="detail-title">{product.title}</h1>
              <StarRating rating={product.rating} />
              <div className="detail-price">${product.price.toFixed(2)}</div>

              <div className="divider" />
              <p className="detail-desc">{product.description}</p>
              <div className="divider" />

              {/* Stock */}
              <div className="stock-info">
                {product.stock > 0 ? (
                  <>
                    <span className="stock-dot green" />
                    <span className="stock-text">In Stock ({product.stock} available)</span>
                  </>
                ) : (
                  <>
                    <span className="stock-dot red" />
                    <span className="stock-text" style={{color: 'var(--red)'}}>Out of Stock</span>
                  </>
                )}
              </div>

              {/* Qty */}
              {product.stock > 0 && (
                <div className="qty-wrap">
                  <label>Quantity:</label>
                  <div className="qty-controls">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="qty-btn">−</button>
                    <span className="qty-num">{qty}</span>
                    <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="qty-btn">+</button>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="detail-actions">
                <button
                  className={`btn btn-primary btn-lg ${added ? 'added' : ''}`}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  style={{flex: 1}}
                >
                  {added ? '✓ Added to Cart!' : product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
                </button>
                {inCart && (
                  <Link to="/cart" className="btn btn-ghost btn-lg">View Cart →</Link>
                )}
              </div>

              {/* Meta */}
              <div className="detail-meta">
                <div className="meta-item"><span>Category</span><strong>{product.category}</strong></div>
                <div className="meta-item"><span>Stock</span><strong>{product.stock} units</strong></div>
                <div className="meta-item"><span>Rating</span><strong>{product.rating?.toFixed(1)} / 5</strong></div>
              </div>

              {/* Trust badges */}
              <div className="trust-badges">
                <div className="trust-badge"><span>🚚</span> Free shipping over $50</div>
                <div className="trust-badge"><span>↩️</span> 30-day returns</div>
                <div className="trust-badge"><span>🔒</span> Secure checkout</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
