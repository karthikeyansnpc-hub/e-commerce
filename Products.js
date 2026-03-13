import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Footer from '../components/Footer';
import './Products.css';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Toys', 'Automotive'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || 'All';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 12 };
        if (keyword) params.keyword = keyword;
        if (category && category !== 'All') params.category = category;
        const { data } = await productService.getAll(params);
        setProducts(data.products || []);
        setPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, category, page]);

  useEffect(() => { setPage(1); }, [keyword, category]);

  const handleCategory = (cat) => {
    const params = {};
    if (cat !== 'All') params.category = cat;
    if (keyword) params.keyword = keyword;
    setSearchParams(params);
  };

  return (
    <div>
      <div className="products-page page-content">
        <div className="container">
          {/* Header */}
          <div className="products-header">
            <div>
              <h1 className="section-title">
                {keyword ? `Results for "${keyword}"` : category !== 'All' ? category : 'All Products'}
              </h1>
              {!loading && <p className="section-sub">{total} products found</p>}
            </div>
          </div>

          {/* Layout */}
          <div className="products-layout">
            {/* Sidebar */}
            <aside className="products-sidebar">
              <div className="sidebar-section">
                <h3>Categories</h3>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`sidebar-cat ${category === cat ? 'active' : ''}`}
                    onClick={() => handleCategory(cat)}
                  >
                    {cat}
                    {category === cat && <span>✓</span>}
                  </button>
                ))}
              </div>
            </aside>

            {/* Products */}
            <div className="products-main">
              {loading ? (
                <Loader text="Loading products..." />
              ) : products.length === 0 ? (
                <div className="empty-state">
                  <div className="icon">📦</div>
                  <h3>No products found</h3>
                  <p>Try adjusting your search or category filter.</p>
                </div>
              ) : (
                <>
                  <div className="products-grid">
                    {products.map((p) => <ProductCard key={p._id} product={p} />)}
                  </div>
                  {pages > 1 && (
                    <div className="pagination">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                      >
                        ← Prev
                      </button>
                      <div className="page-nums">
                        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                          <button
                            key={p}
                            className={`page-num ${page === p ? 'active' : ''}`}
                            onClick={() => setPage(p)}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => setPage((p) => Math.min(pages, p + 1))}
                        disabled={page === pages}
                      >
                        Next →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
