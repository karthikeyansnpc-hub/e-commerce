import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';
import './Cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <div className="page-content container">
          <div className="empty-state">
            <div className="icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some products and they'll show up here.</p>
            <Link to="/products" className="btn btn-primary" style={{marginTop: 20}}>Start Shopping</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const shipping = cartTotal >= 50 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  return (
    <div>
      <div className="page-content">
        <div className="container">
          <div className="cart-header">
            <h1 className="section-title">Shopping Cart</h1>
            <button className="btn btn-ghost btn-sm" onClick={clearCart}>Clear Cart</button>
          </div>

          <div className="cart-layout">
            {/* Items */}
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item._id} className="cart-item">
                  <Link to={`/products/${item._id}`} className="cart-item-img-wrap">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cart-item-img"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/80x80'; }}
                    />
                  </Link>
                  <div className="cart-item-info">
                    <Link to={`/products/${item._id}`} className="cart-item-title">{item.title}</Link>
                    <span className="badge badge-gray">{item.category}</span>
                    <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                      <span className="qty-num">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                    </div>
                    <div className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</div>
                    <button className="remove-btn" onClick={() => removeFromCart(item._id)}>✕</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <div className="card">
                <h2 className="summary-title">Order Summary</h2>
                <div className="summary-row"><span>Subtotal ({cartItems.length} items)</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'free-shipping' : ''}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="summary-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                {shipping > 0 && (
                  <p className="free-ship-notice">
                    Add ${(50 - cartTotal).toFixed(2)} more for free shipping!
                  </p>
                )}
                <div className="divider" />
                <div className="summary-row total-row">
                  <strong>Total</strong>
                  <strong>${total.toFixed(2)}</strong>
                </div>
                <button className="btn btn-primary btn-lg btn-full" style={{marginTop: 20}} onClick={handleCheckout}>
                  {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
                </button>
                <Link to="/products" className="btn btn-ghost btn-full" style={{marginTop: 8}}>
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
