import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/api';
import { InlineLoader } from '../components/Loader';
import Footer from '../components/Footer';
import './Checkout.css';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fullName: '', address: '', city: '', postalCode: '', country: '',
  });

  const shipping = cartTotal >= 50 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const { fullName, address, city, postalCode, country } = form;
    if (!fullName || !address || !city || !postalCode || !country) {
      return setError('Please fill in all shipping fields.');
    }
    if (cartItems.length === 0) return setError('Your cart is empty.');

    setLoading(true);
    try {
      const orderData = {
        products: cartItems.map((i) => ({ product: i._id, quantity: i.quantity })),
        shippingAddress: form,
      };
      const { data } = await orderService.create(orderData);
      clearCart();
      navigate(`/orders/${data._id}?success=true`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div>
      <div className="page-content">
        <div className="container">
          <h1 className="section-title" style={{marginBottom: 32}}>Checkout</h1>

          <form className="checkout-layout" onSubmit={handleSubmit}>
            {/* Shipping */}
            <div className="checkout-main">
              <div className="card">
                <h2 className="checkout-section-title">🚚 Shipping Information</h2>
                {error && <div className="alert alert-error">{error}</div>}

                <div className="input-group">
                  <label>Full Name</label>
                  <input name="fullName" placeholder="John Doe" value={form.fullName} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Street Address</label>
                  <input name="address" placeholder="123 Main Street, Apt 4B" value={form.address} onChange={handleChange} required />
                </div>
                <div className="checkout-row">
                  <div className="input-group">
                    <label>City</label>
                    <input name="city" placeholder="New York" value={form.city} onChange={handleChange} required />
                  </div>
                  <div className="input-group">
                    <label>Postal Code</label>
                    <input name="postalCode" placeholder="10001" value={form.postalCode} onChange={handleChange} required />
                  </div>
                </div>
                <div className="input-group">
                  <label>Country</label>
                  <input name="country" placeholder="United States" value={form.country} onChange={handleChange} required />
                </div>
              </div>

              <div className="card" style={{marginTop: 20}}>
                <h2 className="checkout-section-title">💳 Payment</h2>
                <div className="payment-demo">
                  <div className="payment-notice">
                    <span>ℹ️</span>
                    <span>This is a demo store. No real payment is processed.</span>
                  </div>
                  <div className="input-group">
                    <label>Card Number</label>
                    <input placeholder="4242 4242 4242 4242" disabled />
                  </div>
                  <div className="checkout-row">
                    <div className="input-group">
                      <label>Expiry Date</label>
                      <input placeholder="MM/YY" disabled />
                    </div>
                    <div className="input-group">
                      <label>CVC</label>
                      <input placeholder="123" disabled />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="checkout-sidebar">
              <div className="card">
                <h2 className="checkout-section-title">🛒 Order Summary</h2>
                <div className="checkout-items">
                  {cartItems.map((item) => (
                    <div key={item._id} className="checkout-item">
                      <img src={item.image} alt={item.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/50'; }} />
                      <div className="checkout-item-info">
                        <span className="checkout-item-title">{item.title}</span>
                        <span className="checkout-item-qty">× {item.quantity}</span>
                      </div>
                      <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="divider" />
                <div className="summary-rows">
                  <div className="summary-row-co"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                  <div className="summary-row-co"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
                  <div className="summary-row-co"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                </div>
                <div className="divider" />
                <div className="summary-row-co total">
                  <strong>Total</strong>
                  <strong>${total.toFixed(2)}</strong>
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-full" style={{marginTop: 20}} disabled={loading}>
                  {loading ? <InlineLoader /> : '✓ Place Order'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
