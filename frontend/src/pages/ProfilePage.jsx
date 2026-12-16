import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { orderService, addressService } from '../services/orderService';
import LoadingSpinner from '../components/LoadingSpinner';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

const statusStyles = {
  DELIVERED: 'bg-success/10 text-success',
  SHIPPED: 'bg-primary-container text-primary',
  PROCESSING: 'bg-secondary-container text-on-secondary-container',
  CONFIRMED: 'bg-primary-container text-primary',
  PENDING: 'bg-surface-container text-on-surface-variant',
  CANCELLED: 'bg-error/10 text-error',
};

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { error: showError, success } = useToast();
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      orderService.getMyOrders(0, 20),
      addressService.getAll(),
    ])
      .then(([oRes, aRes]) => {
        setOrders(oRes.data.data?.content || []);
        setAddresses(aRes.data.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (orderId) => {
    if (!confirm('Cancel this order?')) return;
    try {
      await orderService.cancel(orderId);
      success('Order cancelled');
      const { data } = await orderService.getMyOrders(0, 20);
      setOrders(data.data?.content || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Cannot cancel order');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <h1 className="text-xl font-bold text-primary mb-6">Your Account</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg border border-outline p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center text-xl font-bold">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <p className="font-bold text-primary">{user?.name}</p>
              <p className="text-sm text-on-surface-variant">{user?.email}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link to="/wishlist" className="text-sm font-semibold text-secondary hover:underline">Your Wishlist</Link>
            <Link to="/cart" className="text-sm font-semibold text-secondary hover:underline">Your Cart</Link>
            <button type="button" onClick={logout} className="text-sm font-semibold text-error text-left hover:underline">
              Sign Out
            </button>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-outline p-5 lg:col-span-2">
          <h2 className="font-bold text-primary mb-4">Addresses</h2>
          {addresses.length === 0 ? (
            <p className="text-sm text-on-surface-variant">No addresses saved. Add one at checkout.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {addresses.map((addr) => (
                <div key={addr.id} className="text-sm border border-outline rounded-lg p-3">
                  <p className="font-semibold text-primary">
                    {addr.fullName}
                    {addr.isDefault && (
                      <span className="ml-1.5 text-xs bg-primary-container text-on-primary-container px-1.5 py-0.5 rounded">
                        Default
                      </span>
                    )}
                  </p>
                  <p className="text-on-surface-variant mt-0.5">
                    {addr.addressLine1}, {addr.city} – {addr.pincode}
                  </p>
                  <p className="text-on-surface-variant">{addr.phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-primary mb-4">Your Orders</h2>
        {orders.length === 0 ? (
          <p className="text-on-surface-variant">No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-surface rounded-lg border border-outline p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="text-sm">
                    <span className="text-on-surface-variant">Order </span>
                    <span className="font-mono font-semibold text-primary">{order.orderNumber}</span>
                    <span className="text-on-surface-variant ml-3">
                      {order.orderedAt
                        ? new Date(order.orderedAt).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric',
                          })
                        : ''}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${statusStyles[order.status] || ''}`}>
                    {order.status}
                  </span>
                </div>
                <div className="space-y-1 text-sm mb-3">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span className="text-on-surface-variant">
                        {item.productName} × {item.quantity}
                      </span>
                      <span className="tabular-nums">{formatPrice(item.lineTotal)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-primary tabular-nums">
                    Total: {formatPrice(order.totalAmount)}
                  </span>
                  <div className="flex gap-3">
                    {['PENDING', 'CONFIRMED', 'PROCESSING'].includes(order.status) && (
                      <button
                        type="button"
                        onClick={() => handleCancel(order.id)}
                        className="text-sm font-semibold text-error hover:underline"
                      >
                        Cancel
                      </button>
                    )}
                    <span className="text-xs text-on-surface-variant">
                      {order.paymentMethod} · {order.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
