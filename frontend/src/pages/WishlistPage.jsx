import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { wishlistService } from '../services/cartService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

export default function WishlistPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();

  const load = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const { data } = await wishlistService.get();
      setItems(data.data || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
        <EmptyState
          icon="favorite"
          title="Sign in to view your wishlist"
          actionLabel="Sign In"
          onAction={() => navigate('/auth')}
        />
      </div>
    );
  }

  if (loading) return <LoadingSpinner />;

  const handleAddToCart = async (product) => {
    try {
      await addToCart(product.id, 1);
      success('Added to cart!');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      const { data } = await wishlistService.removeItem(productId);
      setItems(data.data || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to remove');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
        <EmptyState
          icon="favorite"
          title="Your wishlist is empty"
          message="Save items you love by clicking the heart icon on any product."
          actionLabel="Browse Products"
          onAction={() => navigate('/products')}
        />
      </div>
    );
  }

  const toCard = (item) => ({
    id: item.productId,
    name: item.productName,
    price: Number(item.price),
    originalPrice: Number(item.originalPrice),
    discountPercent: item.discountPercent || 0,
    rating: item.rating || 0,
    reviewCount: 0,
    stock: item.stock,
    image: item.productImage || '',
  });

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <h1 className="text-xl font-bold text-primary mb-6">
        Your Wishlist ({items.length})
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {items.map((item) => (
          <div key={item.id} className="relative">
            <ProductCard product={toCard(item)} onAddToCart={handleAddToCart} />
            <button
              type="button"
              onClick={() => removeFromWishlist(item.productId)}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-surface border border-outline flex items-center justify-center hover:bg-error hover:text-on-error hover:border-error transition z-10"
              aria-label="Remove from wishlist"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
