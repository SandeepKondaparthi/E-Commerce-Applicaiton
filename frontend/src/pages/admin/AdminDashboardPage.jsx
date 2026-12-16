import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const formatPrice = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then((res) => setStats(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { label: 'Total Products', value: stats?.totalProducts ?? 0, icon: 'inventory_2', link: '/admin/products', color: 'bg-primary' },
    { label: 'Total Users', value: stats?.totalUsers ?? 0, icon: 'group', link: null, color: 'bg-navy-subnav' },
    { label: 'Total Orders', value: stats?.totalOrders ?? 0, icon: 'receipt_long', link: '/admin/orders', color: 'bg-secondary' },
    { label: 'Total Sales', value: formatPrice(stats?.totalSales), icon: 'payments', link: null, color: 'bg-success' },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-primary">Admin Dashboard</h1>
          <p className="text-sm text-on-surface-variant">OneStore overview</p>
        </div>
        <Link to="/" className="text-sm text-secondary font-semibold hover:underline">← Back to store</Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="bg-surface border border-outline rounded-lg p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-on-surface-variant mb-1">{c.label}</p>
                <p className="text-2xl font-bold text-primary tabular-nums">{c.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-lg ${c.color} text-white flex items-center justify-center`}>
                <span className="material-symbols-outlined text-[22px]">{c.icon}</span>
              </div>
            </div>
            {c.link && (
              <Link to={c.link} className="text-xs font-semibold text-secondary mt-3 inline-block hover:underline">
                Manage →
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface border border-outline rounded-lg p-4">
          <p className="text-sm text-on-surface-variant">Pending / In progress</p>
          <p className="text-xl font-bold text-primary tabular-nums">{stats?.pendingOrders ?? 0}</p>
        </div>
        <div className="bg-surface border border-outline rounded-lg p-4">
          <p className="text-sm text-on-surface-variant">Delivered</p>
          <p className="text-xl font-bold text-success tabular-nums">{stats?.deliveredOrders ?? 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link to="/admin/products"
          className="bg-surface border border-outline rounded-lg p-5 hover:border-secondary transition flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary text-[28px]">inventory_2</span>
          <div>
            <p className="font-semibold text-primary">Products</p>
            <p className="text-xs text-on-surface-variant">Add, edit, delete products</p>
          </div>
        </Link>
        <Link to="/admin/categories"
          className="bg-surface border border-outline rounded-lg p-5 hover:border-secondary transition flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary text-[28px]">category</span>
          <div>
            <p className="font-semibold text-primary">Categories</p>
            <p className="text-xs text-on-surface-variant">Manage categories</p>
          </div>
        </Link>
        <Link to="/admin/orders"
          className="bg-surface border border-outline rounded-lg p-5 hover:border-secondary transition flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary text-[28px]">receipt_long</span>
          <div>
            <p className="font-semibold text-primary">Orders</p>
            <p className="text-xs text-on-surface-variant">View & update status</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
