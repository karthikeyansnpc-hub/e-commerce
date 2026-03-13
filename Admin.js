import { useState, useEffect } from 'react';
import { productService, orderService } from '../services/api';
import Loader from '../components/Loader';
import { InlineLoader } from '../components/Loader';
import Footer from '../components/Footer';
import './Admin.css';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Toys', 'Automotive'];
const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const STATUS_COLORS = {
  Pending: 'badge-amber', Processing: 'badge-purple',
  Shipped: 'badge-purple', Delivered: 'badge-green', Cancelled: 'badge-red',
};

const EMPTY_FORM = { title: '', description: '', price: '', category: 'Electronics', image: '', stock: '', rating: '' };

export default function Admin() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, ordRes] = await Promise.all([
        productService.getAll({ limit: 100 }),
        orderService.getAll(),
      ]);
      setProducts(prodRes.data.products || []);
      setOrders(ordRes.data || []);
    } catch {
      setError('Failed to load data.');
    } finally {
      setLoading(false);
    }
  };

  const showMsg = (msg, isError = false) => {
    if (isError) { setError(msg); setSuccess(''); }
    else { setSuccess(msg); setError(''); }
    setTimeout(() => { setError(''); setSuccess(''); }, 3000);
  };

  const openCreate = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setForm({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock,
      rating: product.rating,
    });
    setShowForm(true);
  };

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.price || !form.category) {
      return showMsg('Please fill in all required fields.', true);
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock) || 0,
        rating: parseFloat(form.rating) || 0,
      };
      if (editingProduct) {
        await productService.update(editingProduct._id, payload);
        showMsg('Product updated successfully!');
      } else {
        await productService.create(payload);
        showMsg('Product created successfully!');
      }
      setShowForm(false);
      fetchData();
    } catch (err) {
      showMsg(err.response?.data?.message || 'Failed to save product.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await productService.delete(id);
      showMsg('Product deleted.');
      setDeleteConfirm(null);
      fetchData();
    } catch {
      showMsg('Failed to delete product.', true);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
      showMsg('Order status updated.');
    } catch {
      showMsg('Failed to update order status.', true);
    }
  };

  const totalRevenue = orders.filter((o) => o.orderStatus !== 'Cancelled').reduce((s, o) => s + o.totalPrice, 0);

  if (loading) return <Loader text="Loading admin dashboard..." />;

  return (
    <div>
      <div className="page-content">
        <div className="container">

          {/* Header */}
          <div className="admin-header">
            <div>
              <h1 className="section-title">Admin Dashboard</h1>
              <p className="section-sub">Manage products, orders, and store settings</p>
            </div>
          </div>

          {/* Alerts */}
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Stats */}
          <div className="admin-stats">
            {[
              { label: 'Total Products', value: products.length, icon: '📦' },
              { label: 'Total Orders', value: orders.length, icon: '🛒' },
              { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: '💰' },
              { label: 'Pending Orders', value: orders.filter((o) => o.orderStatus === 'Pending').length, icon: '⏳' },
            ].map((s) => (
              <div key={s.label} className="admin-stat-card">
                <div className="stat-icon">{s.icon}</div>
                <div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="admin-tabs">
            <button className={`admin-tab ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>
              📦 Products ({products.length})
            </button>
            <button className={`admin-tab ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
              🛒 Orders ({orders.length})
            </button>
          </div>

          {/* Products Tab */}
          {tab === 'products' && (
            <div>
              <div className="tab-toolbar">
                <span className="tab-count">{products.length} products total</span>
                <button className="btn btn-primary" onClick={openCreate}>+ Add Product</button>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Rating</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="table-product">
                            <img src={p.image} alt={p.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/40'; }} />
                            <span className="table-product-title">{p.title}</span>
                          </div>
                        </td>
                        <td><span className="badge badge-gray">{p.category}</span></td>
                        <td className="table-price">${p.price.toFixed(2)}</td>
                        <td>
                          <span className={p.stock === 0 ? 'badge badge-red' : p.stock < 10 ? 'badge badge-amber' : 'badge badge-green'}>
                            {p.stock}
                          </span>
                        </td>
                        <td>
                          <span className="table-rating">⭐ {p.rating?.toFixed(1)}</span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>✏️ Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => setDeleteConfirm(p._id)}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {tab === 'orders' && (
            <div>
              <div className="tab-toolbar">
                <span className="tab-count">{orders.length} orders total</span>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o._id}>
                        <td>
                          <span className="order-id-cell">#{o._id.slice(-8).toUpperCase()}</span>
                        </td>
                        <td>
                          <div className="order-customer">
                            <span className="customer-name">{o.user?.name || 'Unknown'}</span>
                            <span className="customer-email">{o.user?.email}</span>
                          </div>
                        </td>
                        <td>{o.products.reduce((s, i) => s + i.quantity, 0)} items</td>
                        <td className="table-price">${o.totalPrice.toFixed(2)}</td>
                        <td className="table-date">
                          {new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>
                        <td>
                          <select
                            className="status-select"
                            value={o.orderStatus}
                            onChange={(e) => handleStatusChange(o._id, e.target.value)}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="modal">
            <div className="modal-header">
              <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleFormSubmit} className="modal-body">
              <div className="input-group">
                <label>Title *</label>
                <input name="title" value={form.title} onChange={handleFormChange} placeholder="Product title" required />
              </div>
              <div className="input-group">
                <label>Description *</label>
                <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Product description" rows={3} style={{ resize: 'vertical' }} required />
              </div>
              <div className="modal-row">
                <div className="input-group">
                  <label>Price ($) *</label>
                  <input type="number" name="price" value={form.price} onChange={handleFormChange} placeholder="0.00" min="0" step="0.01" required />
                </div>
                <div className="input-group">
                  <label>Stock *</label>
                  <input type="number" name="stock" value={form.stock} onChange={handleFormChange} placeholder="0" min="0" required />
                </div>
              </div>
              <div className="modal-row">
                <div className="input-group">
                  <label>Category *</label>
                  <select name="category" value={form.category} onChange={handleFormChange}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="input-group">
                  <label>Rating (0–5)</label>
                  <input type="number" name="rating" value={form.rating} onChange={handleFormChange} placeholder="4.5" min="0" max="5" step="0.1" />
                </div>
              </div>
              <div className="input-group">
                <label>Image URL</label>
                <input name="image" value={form.image} onChange={handleFormChange} placeholder="https://..." />
              </div>
              {form.image && (
                <div className="img-preview">
                  <img src={form.image} alt="Preview" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
              )}
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? <InlineLoader /> : editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Delete Product</h2>
              <button className="modal-close" onClick={() => setDeleteConfirm(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-2)', marginBottom: 24 }}>
                Are you sure you want to delete this product? This action cannot be undone.
              </p>
              <div className="modal-actions">
                <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                <button className="btn btn-danger" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
