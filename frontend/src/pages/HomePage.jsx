import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService, categoryService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  useEffect(() => {
    const load = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          categoryService.getAll(),
          productService.getAll({ size: 8 }),
        ]);
        setCategories(catRes.data.data || []);
        setProducts(prodRes.data.data?.content || []);
      } catch (err) {
        console.error('Failed to load home data', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) { navigate('/auth'); return; }
    try {
      await addToCart(product.id, 1);
      success('Added to cart!');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  // Normalize product for ProductCard (API shape)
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

  if (loading) return <LoadingSpinner />;

  const dealProducts = products
    .filter((p) => (p.discountPercent ?? 0) >= 15)
    .slice(0, 4)
    .map(toCardProduct);
  const featured = products.map(toCardProduct);

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 space-y-10">
      <section className="relative rounded-xl overflow-hidden bg-primary text-on-primary">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent z-10" />
        <div className="relative z-20 px-6 md:px-12 py-12 md:py-16 max-w-xl">
          <p className="text-secondary font-semibold text-sm mb-2">Festive Season Sale</p>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-3">
            Everything You Need,<br />All in One Place
          </h1>
          <p className="text-primary-container mb-6 text-sm md:text-base">
            Discover top deals on electronics, fashion, home & more. Free delivery on eligible orders.
          </p>
          <Link
            to="/products?deals=true"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition"
          >
            Shop Deals
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-primary">Shop by Category</h2>
          <Link to="/products" className="text-sm font-semibold text-secondary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {dealProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-primary">Today&apos;s Deals</h2>
            <Link to="/products?deals=true" className="text-sm font-semibold text-secondary hover:underline">
              See all deals
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {dealProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-primary">Recommended for You</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}
