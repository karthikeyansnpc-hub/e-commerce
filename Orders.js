import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/api';
import Loader from '../components/Loader';
import Footer from '../components/Footer';
import './Orders.css';

const STATUS_COLORS = {
  Pending:    'badge-amber',
  Processing: 'badge-purple',
  Shipped:    'badge-purple',
  Delivered:  'badge-green',
  Cancelled:  'badge-red',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await orderService.getMyOrders();
        setOrders(data);
      } catch {
        setError('Failed to load orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader text="Loading your orders..." />;

  return (
    <div>
      <div className="page-content">
        <div className="container">
          <h1 className="section-title" style={{ marginBottom: 8 }}>My Orders</h1>
          <p className="section-sub">Track and manage all your orders</p>

          {error && <div className="alert alert-error">{error}</div>}

          {orders.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📦</div>
              <h3>No orders yet</h3>
              <p>You haven't placed any orders. Start shopping!</p>
              <Link to="/products" className="btn btn-primary" style={{ marginTop: 16 }}>
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-card-header">
                    <div className="order-meta">
                      <span className="order-id">#{order._id.slice(-8).toUpperCase()}</span>
                      <span className={`badge ${STATUS_COLORS[order.orderStatus] || 'badge-gray'}`}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <div className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric',
                      })}
                    </div>
                  </div>

                  <div className="order-products-preview">
                    {order.products.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="order-product-thumb">
                        <img
                          src={item.image}
                          alt={item.title}
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/48'; }}
                        />
                      </div>
                    ))}
                    {order.products.length > 4 && (
                      <div className="order-product-more">+{order.products.length - 4}</div>
                    )}
                    <div className="order-product-names">
                      {order.products.slice(0, 2).map((item, i) => (
                        <span key={i}>{item.title}{i < Math.min(1, order.products.length - 1) ? ', ' : ''}</span>
                      ))}
                      {order.products.length > 2 && <span> and {order.products.length - 2} more</span>}
                    </div>
                  </div>

                  <div className="order-card-footer">
                    <div className="order-ship-to">
                      <span>📍</span>
                      <span>{order.shippingAddress?.city}, {order.shippingAddress?.country}</span>
                    </div>
                    <div className="order-total-wrap">
                      <span className="order-total">${order.totalPrice.toFixed(2)}</span>
                      <Link to={`/orders/${order._id}`} className="btn btn-ghost btn-sm">
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
