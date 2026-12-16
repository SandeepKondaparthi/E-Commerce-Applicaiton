import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService, categoryService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryId = searchParams.get('category') ? Number(searchParams.get('category')) : null;

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [page, setPage] = useState(0);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  useEffect(() => {
    categoryService.getAll().then((res) => setCategories(res.data.data || [])).catch(console.error);
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      let res;
      if (query) {
        res = await productService.search(query, { categoryId, page, size: 12 });
      } else if (categoryId) {
        res = await productService.getByCategory(categoryId, { page, size: 12 });
      } else {
        res = await productService.getAll({ page, size: 12, sortBy, sortDir });
      }
      const data = res.data.data;
      setProducts(data?.content || []);
      setTotalElements(data?.totalElements ?? 0);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [query, categoryId, page, sortBy, sortDir]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) { navigate('/auth'); return; }
    try {
      await addToCart(product.id, 1);
      success('Added to cart!');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  const toCardProduct = (p) => ({
    id: p.id,
    name: p.name,
    price: Number(p.effectivePrice ?? p.discountPrice ?? p.price),
    originalPrice: Number(p.price),
    discountPercent: p.discountPercent ?? 0,
    rating: p.averageRating ?? 0,
    reviewCount: p.reviewCount ?? 0,
    stock: p.stock,
    image: p.primaryImageUrl || p.imageUrls?.[0] || '',
    brand: p.brand,
  });

  const categoryName = categoryId
    ? categories.find((c) => c.id === categoryId)?.name
    : null;

  const handleSortChange = (value) => {
    if (value === 'price_asc') { setSortBy('price'); setSortDir('asc'); }
    else if (value === 'price_desc') { setSortBy('price'); setSortDir('desc'); }
    else if (value === 'rating') { setSortBy('averageRating'); setSortDir('desc'); }
    else { setSortBy('id'); setSortDir('asc'); }
    setPage(0);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-primary">
          {query ? `Results for “${query}”` : categoryName || 'All Products'}
        </h1>
        <p className="text-sm text-on-surface-variant mt-0.5">
          {totalElements} product{totalElements !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-56 shrink-0 space-y-5">
          <div className="bg-surface rounded-lg border border-outline p-4">
            <h3 className="font-semibold text-sm text-primary mb-3">Category</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    searchParams.delete('category');
                    setSearchParams(searchParams);
                    setPage(0);
                  }}
                  className={`text-left w-full ${!categoryId ? 'font-semibold text-secondary' : 'text-on-surface hover:text-secondary'}`}
                >
                  All
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => {
                      searchParams.set('category', String(c.id));
                      setSearchParams(searchParams);
                      setPage(0);
                    }}
                    className={`text-left w-full ${categoryId === c.id ? 'font-semibold text-secondary' : 'text-on-surface hover:text-secondary'}`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-on-surface-variant">Sort by</span>
            <select
              onChange={(e) => handleSortChange(e.target.value)}
              className="text-sm border border-outline rounded px-3 py-1.5 bg-surface text-on-surface focus:border-secondary outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : products.length === 0 ? (
            <div className="bg-surface rounded-lg border border-outline p-12 text-center">
              <span className="material-symbols-outlined text-[48px] text-outline mb-3">search_off</span>
              <p className="font-semibold text-primary">No products found</p>
              <p className="text-sm text-on-surface-variant mt-1">Try adjusting filters or search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={toCardProduct(p)} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
