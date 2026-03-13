import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Footer from '../components/Footer';
import './Home.css';

const CATEGORIES = [
  { name: 'Electronics', emoji: '💻', desc: 'Gadgets & devices' },
  { name: 'Clothing', emoji: '👕', desc: 'Fashion & apparel' },
  { name: 'Books', emoji: '📚', desc: 'Knowledge & stories' },
  { name: 'Home & Garden', emoji: '🏡', desc: 'For your space' },
  { name: 'Sports', emoji: '⚽', desc: 'Active lifestyle' },
  { name: 'Beauty', emoji: '✨', desc: 'Skincare & makeup' },
  { name: 'Toys', emoji: '🎮', desc: 'Fun for everyone' },
  { name: 'Automotive', emoji: '🚗', desc: 'Car accessories' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featRes, latestRes] = await Promise.all([
          productService.getFeatured(),
          productService.getAll({ limit: 8 }),
        ]);
        setFeatured(featRes.data.slice(0, 4));
        setLatest(latestRes.data.products || []);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) navigate(`/products?keyword=${encodeURIComponent(searchQ.trim())}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb-1" />
          <div className="hero-orb orb-2" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-content">
          <div className="hero-badge">🎉 Free shipping on orders over $50</div>
          <h1 className="hero-title">
            Shop Smarter,<br />
            <span className="gradient-text">Live Better</span>
          </h1>
          <p className="hero-sub">
            Discover millions of products at unbeatable prices. Premium quality, fast delivery, and hassle-free returns.
          </p>
          <form className="hero-search" onSubmit={handleHeroSearch}>
            <span className="hs-icon">🔍</span>
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
          <div className="hero-tags">
            {['iPhone 15', 'Nike Air Max', 'MacBook', 'Headphones'].map((t) => (
              <button key={t} className="tag-pill" onClick={() => navigate(`/products?keyword=${t}`)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container stats-inner">
          {[
            { label: 'Products', value: '2M+' },
            { label: 'Customers', value: '500K+' },
            { label: 'Countries', value: '80+' },
            { label: 'Reviews', value: '4.9★' },
          ].map((s) => (
            <div key={s.label} className="stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-sub">Find exactly what you're looking for</p>
            </div>
            <Link to="/products" className="btn btn-ghost btn-sm">View All →</Link>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="cat-card"
              >
                <div className="cat-emoji">{cat.emoji}</div>
                <h3>{cat.name}</h3>
                <p>{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">⭐ Featured Products</h2>
              <p className="section-sub">Top-rated picks loved by our customers</p>
            </div>
            <Link to="/products" className="btn btn-ghost btn-sm">See All →</Link>
          </div>
          {loading ? (
            <Loader text="Loading featured products..." />
          ) : featured.length > 0 ? (
            <div className="grid-4">
              {featured.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <p className="no-products">No featured products yet.</p>
          )}
        </div>
      </section>

      {/* Promo banner */}
      <section className="section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-orb" />
            <div className="promo-content">
              <div className="promo-badge">Limited Time</div>
              <h2>Summer Sale — Up to 60% Off</h2>
              <p>Shop our biggest sale of the year on electronics, clothing, and more.</p>
              <Link to="/products" className="btn btn-primary btn-lg">Shop the Sale</Link>
            </div>
            <div className="promo-emoji">🛍️</div>
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">🆕 Latest Arrivals</h2>
              <p className="section-sub">Fresh products just added to our store</p>
            </div>
            <Link to="/products" className="btn btn-ghost btn-sm">Browse All →</Link>
          </div>
          {loading ? (
            <Loader text="Loading products..." />
          ) : latest.length > 0 ? (
            <div className="grid-4">
              {latest.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <p className="no-products">No products yet.</p>
          )}
        </div>
      </section>

      {/* Why Us */}
      <section className="section section-dark">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 40 }}>Why Choose ShopWave?</h2>
          <div className="why-grid">
            {[
              { icon: '🚀', title: 'Fast Shipping', desc: 'Same-day dispatch on orders placed before 2pm. Tracking included.' },
              { icon: '🔒', title: 'Secure Payment', desc: 'Your payment info is always encrypted and protected.' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day hassle-free returns on all products, no questions asked.' },
              { icon: '💬', title: '24/7 Support', desc: 'Our team is always here to help you with any questions.' },
            ].map((f) => (
              <div key={f.title} className="why-card">
                <div className="why-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
