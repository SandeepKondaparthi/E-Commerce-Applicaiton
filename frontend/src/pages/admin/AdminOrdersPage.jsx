import { useToast } from '../../context/ToastContext';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminOrderService } from '../../services/orderService';
import LoadingSpinner from '../../components/LoadingSpinner';

const formatPrice = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);

const STATUSES = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { success, error: showError } = useToast();
  const [updating, setUpdating] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await adminOrderService.getAll(0, 50);
      setOrders(data.data?.content || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (orderId, status) => {
    setUpdating(orderId);
    try {
      await adminOrderService.updateStatus(orderId, status);
      await load();
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-primary">Manage Orders</h1>
          <p className="text-sm text-on-surface-variant">{orders.length} orders</p>
        </div>
        <Link to="/admin" className="text-sm text-secondary font-semibold hover:underline">← Dashboard</Link>
      </div>

      <div className="bg-surface border border-outline rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-surface-container text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Order</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Items</th>
              <th className="px-4 py-3 font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold">Payment</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-on-surface-variant">No orders yet</td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id} className="border-t border-outline">
                  <td className="px-4 py-3">
                    <span className="font-mono font-semibold text-primary">{o.orderNumber}</span>
                  </td>
                  <td className="px-4 py-3 text-on-surface-variant">
                    {o.orderedAt
                      ? new Date(o.orderedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                      : '—'}
                  </td>
                  <td className="px-4 py-3 text-on-surface-variant">
                    {o.items?.length || 0} item(s)
                  </td>
                  <td className="px-4 py-3 tabular-nums font-semibold">{formatPrice(o.totalAmount)}</td>
                  <td className="px-4 py-3 text-xs">
                    {o.paymentMethod}<br />
                    <span className="text-on-surface-variant">{o.paymentStatus}</span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={o.status}
                      disabled={updating === o.id}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      className="text-sm border border-outline rounded px-2 py-1.5 bg-surface focus:border-secondary outline-none"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
