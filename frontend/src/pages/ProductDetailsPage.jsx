import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import { wishlistService } from '../services/cartService';
import LoadingSpinner from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [wishlisting, setWishlisting] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  useEffect(() => {
    setLoading(true);
    productService
      .getById(id)
      .then((res) => setProduct(res.data.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, qty);
      success('Added to cart!');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    setWishlisting(true);
    try {
      await wishlistService.addItem(product.id);
      success('Added to wishlist!');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to add to wishlist');
    } finally {
      setWishlisting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-16 text-center">
        <h1 className="text-xl font-bold text-primary mb-2">Product not found</h1>
        <Link to="/products" className="text-secondary font-semibold hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  const effectivePrice = Number(product.effectivePrice ?? product.discountPrice ?? product.price);
  const originalPrice = Number(product.price);
  const image = product.primaryImageUrl || product.imageUrls?.[0] || '';

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <nav className="text-sm text-on-surface-variant mb-4">
        <Link to="/" className="hover:text-secondary">Home</Link>
        <span className="mx-1.5">/</span>
        <Link to="/products" className="hover:text-secondary">Products</Link>
        <span className="mx-1.5">/</span>
        <span className="text-on-surface">{product.name?.slice(0, 40)}…</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-surface rounded-lg border border-outline p-6 flex items-center justify-center">
          {image ? (
            <img src={image} alt={product.name} className="max-w-full max-h-[400px] object-contain" />
          ) : (
            <span className="material-symbols-outlined text-[80px] text-outline">image</span>
          )}
        </div>

        <div className="space-y-4">
          <div>
            {product.brand && (
              <p className="text-sm text-secondary font-semibold mb-1">{product.brand}</p>
            )}
            <h1 className="text-xl md:text-2xl font-bold text-primary leading-snug">
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold tabular-nums">{product.averageRating?.toFixed(1)}</span>
            <div className="flex text-secondary">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="material-symbols-outlined text-[16px]"
                  style={{
                    fontVariationSettings:
                      star <= Math.round(product.averageRating || 0) ? "'FILL' 1" : "'FILL' 0",
                  }}
                >
                  star
                </span>
              ))}
            </div>
            <span className="text-sm text-on-surface-variant">
              ({(product.reviewCount || 0).toLocaleString('en-IN')} ratings)
            </span>
          </div>

          <div className="border-t border-outline pt-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary tabular-nums">
                {formatPrice(effectivePrice)}
              </span>
              {originalPrice > effectivePrice && (
                <>
                  <span className="text-lg text-on-surface-variant line-through tabular-nums">
                    {formatPrice(originalPrice)}
                  </span>
                  {product.discountPercent > 0 && (
                    <span className="text-sm font-semibold text-discount">
                      {product.discountPercent}% off
                    </span>
                  )}
                </>
              )}
            </div>
            <p className="text-xs text-on-surface-variant mt-1">Inclusive of all taxes</p>
          </div>

          <p className={`text-sm font-semibold ${product.stock > 0 ? 'text-success' : 'text-error'}`}>
            {product.stock > 0 ? `In stock (${product.stock} available)` : 'Out of stock'}
          </p>

          {product.description && (
            <p className="text-sm text-on-surface leading-relaxed">{product.description}</p>
          )}

          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center border border-outline rounded overflow-hidden">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 hover:bg-surface-container transition"
              >
                −
              </button>
              <span className="px-4 py-2 text-sm font-semibold tabular-nums border-x border-outline">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                className="px-3 py-2 hover:bg-surface-container transition"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.stock || adding}
              className="flex-1 py-3 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {adding ? 'Adding…' : 'Add to Cart'}
            </button>
            <button
              type="button"
              disabled={!product.stock}
              className="flex-1 py-3 rounded bg-primary text-on-primary font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={handleWishlist}
              disabled={wishlisting}
              className="py-3 px-4 rounded border border-outline font-semibold hover:border-secondary transition disabled:opacity-50"
              title="Add to Wishlist"
            >
              <span className="material-symbols-outlined text-[22px] align-middle">
                {wishlisting ? 'progress_activity' : 'favorite'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
