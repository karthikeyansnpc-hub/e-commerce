import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { orderService } from '../services/api';
import Loader from '../components/Loader';
import Footer from '../components/Footer';
import './OrderDetail.css';

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];
const STATUS_COLORS = {
  Pending: 'badge-amber',
  Processing: 'badge-purple',
  Shipped: 'badge-purple',
  Delivered: 'badge-green',
  Cancelled: 'badge-red',
};

export default function OrderDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const success = searchParams.get('success') === 'true';
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await orderService.getById(id);
        setOrder(data);
      } catch {
        setError('Order not found or you are not authorized.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Loader text="Loading order..." />;
  if (error) return (
    <div className="container page-content">
      <div className="empty-state">
        <div className="icon">😕</div>
        <h3>{error}</h3>
        <Link to="/orders" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Orders</Link>
      </div>
    </div>
  );

  const currentStep = STATUS_STEPS.indexOf(order.orderStatus);
  const isCancelled = order.orderStatus === 'Cancelled';

  return (
    <div>
      <div className="page-content">
        <div className="container">

          {/* Success banner */}
          {success && (
            <div className="success-banner">
              <span className="success-icon">🎉</span>
              <div>
                <strong>Order placed successfully!</strong>
                <p>Thank you for your purchase. Your order is being processed.</p>
              </div>
            </div>
          )}

          {/* Header */}
          <div className="order-detail-header">
            <div>
              <div className="breadcrumb" style={{ marginBottom: 8 }}>
                <Link to="/orders">My Orders</Link> › <span>Order Details</span>
              </div>
              <h1 className="section-title">
                Order #{order._id.slice(-8).toUpperCase()}
              </h1>
              <p className="order-detail-date">
                Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
                })}
              </p>
            </div>
            <span className={`badge ${STATUS_COLORS[order.orderStatus] || 'badge-gray'}`} style={{ fontSize: '0.9rem', padding: '8px 16px' }}>
              {order.orderStatus}
            </span>
          </div>

          {/* Progress tracker */}
          {!isCancelled && (
            <div className="card status-tracker">
              <div className="tracker-steps">
                {STATUS_STEPS.map((step, idx) => (
                  <div key={step} className={`tracker-step ${idx <= currentStep ? 'done' : ''} ${idx === currentStep ? 'active' : ''}`}>
                    <div className="step-circle">
                      {idx < currentStep ? '✓' : idx + 1}
                    </div>
                    <span className="step-label">{step}</span>
                    {idx < STATUS_STEPS.length - 1 && (
                      <div className={`step-line ${idx < currentStep ? 'done' : ''}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="order-detail-layout">
            {/* Left column */}
            <div className="order-detail-main">

              {/* Products */}
              <div className="card">
                <h2 className="detail-section-title">Order Items</h2>
                <div className="order-items-list">
                  {order.products.map((item, idx) => (
                    <div key={idx} className="order-detail-item">
                      <div className="odi-img-wrap">
                        <img
                          src={item.image}
                          alt={item.title}
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/80x80'; }}
                        />
                      </div>
                      <div className="odi-info">
                        <span className="odi-title">{item.title}</span>
                        <span className="odi-qty">Quantity: {item.quantity}</span>
                        <span className="odi-unit">${item.price.toFixed(2)} each</span>
                      </div>
                      <div className="odi-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping */}
              <div className="card">
                <h2 className="detail-section-title">🚚 Shipping Address</h2>
                <div className="shipping-info">
                  <p><strong>{order.shippingAddress.fullName}</strong></p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                  <p>{order.shippingAddress.country}</p>
                </div>
              </div>
            </div>

            {/* Right column - Summary */}
            <div className="order-detail-sidebar">
              <div className="card">
                <h2 className="detail-section-title">Order Summary</h2>
                <div className="summary-rows">
                  <div className="summary-row-co">
                    <span>Items ({order.products.reduce((s, i) => s + i.quantity, 0)})</span>
                    <span>${order.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row-co">
                    <span>Shipping</span>
                    <span className={order.totalPrice >= 50 ? 'text-green' : ''}>
                      {order.totalPrice >= 50 ? 'FREE' : '$9.99'}
                    </span>
                  </div>
                  <div className="summary-row-co">
                    <span>Status</span>
                    <span className={`badge ${STATUS_COLORS[order.orderStatus] || 'badge-gray'}`}>
                      {order.orderStatus}
                    </span>
                  </div>
                  <div className="summary-row-co">
                    <span>Payment</span>
                    <span className={order.isPaid ? 'text-green' : 'text-amber'}>
                      {order.isPaid ? '✓ Paid' : 'Pending'}
                    </span>
                  </div>
                </div>
                <div className="divider" />
                <div className="summary-row-co total">
                  <strong>Total Paid</strong>
                  <strong>${order.totalPrice.toFixed(2)}</strong>
                </div>
              </div>

              <Link to="/orders" className="btn btn-ghost btn-full" style={{ marginTop: 12 }}>
                ← Back to Orders
              </Link>
              <Link to="/products" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
