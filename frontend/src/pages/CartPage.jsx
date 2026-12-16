import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

export default function CartPage() {
  const { cart, loading, updateQuantity, removeItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
        <EmptyState
          icon="shopping_cart"
          title="Sign in to view your cart"
          message="Your cart is saved to your account."
          actionLabel="Sign In"
          onAction={() => navigate('/auth')}
        />
      </div>
    );
  }

  if (loading) return <LoadingSpinner />;

  const items = cart.items || [];
  const subtotal = Number(cart.subtotal || 0);
  const itemCount = cart.totalItems || 0;

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
        <EmptyState
          icon="shopping_cart"
          title="Your cart is empty"
          message="Looks like you haven't added anything yet. Start shopping!"
          actionLabel="Continue Shopping"
          onAction={() => navigate('/products')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <h1 className="text-xl font-bold text-primary mb-6">
        Shopping Cart ({itemCount} item{itemCount !== 1 ? 's' : ''})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-surface rounded-lg border border-outline p-4 flex gap-4">
              <Link to={`/products/${item.productId}`} className="shrink-0">
                <img
                  src={item.productImage || ''}
                  alt={item.productName}
                  className="w-24 h-24 object-cover rounded bg-surface-container"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  to={`/products/${item.productId}`}
                  className="font-semibold text-sm text-primary hover:text-secondary line-clamp-2"
                >
                  {item.productName}
                </Link>
                <p className="text-xs text-success mt-1">
                  {item.stock > 0 ? 'In stock' : 'Out of stock'}
                </p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center border border-outline rounded overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 hover:bg-surface-container text-sm"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 text-sm font-semibold tabular-nums border-x border-outline">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 hover:bg-surface-container text-sm"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-sm text-on-surface-variant hover:text-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-primary tabular-nums">
                  {formatPrice(item.lineTotal)}
                </p>
                {Number(item.originalPrice) > Number(item.unitPrice) && (
                  <p className="text-xs text-on-surface-variant line-through tabular-nums">
                    {formatPrice(Number(item.originalPrice) * item.quantity)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-lg border border-outline p-5 h-fit sticky top-24">
          <h2 className="font-semibold text-primary mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subtotal ({itemCount} items)</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Delivery</span>
              <span className="text-success">FREE</span>
            </div>
            <div className="border-t border-outline pt-2 mt-2 flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="tabular-nums text-primary">{formatPrice(subtotal)}</span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="mt-5 block w-full py-3 rounded bg-secondary text-on-secondary text-center font-semibold hover:opacity-90 transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
