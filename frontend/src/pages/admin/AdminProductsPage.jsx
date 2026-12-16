import { useToast } from '../../context/ToastContext';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminProductService, categoryService } from '../../services/productService';
import LoadingSpinner from '../../components/LoadingSpinner';

const formatPrice = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { success, error: showError } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '', description: '', price: '', discountPrice: '', stock: '', brand: '', categoryId: '', imageUrl: '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        adminProductService.getAll({ size: 50 }),
        categoryService.getAll(),
      ]);
      setProducts(pRes.data.data?.content || []);
      setCategories(cRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', description: '', price: '', discountPrice: '', stock: '', brand: '', categoryId: categories[0]?.id || '', imageUrl: '' });
    setShowForm(true);
    setError('');
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name || '',
      description: p.description || '',
      price: p.price ?? '',
      discountPrice: p.discountPrice ?? '',
      stock: p.stock ?? '',
      brand: p.brand || '',
      categoryId: p.categoryId || '',
      imageUrl: p.primaryImageUrl || '',
    });
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      stock: Number(form.stock),
      brand: form.brand,
      categoryId: Number(form.categoryId),
      imageUrl: form.imageUrl || null,
      active: true,
    };
    try {
      if (editing) {
        await adminProductService.update(editing.id, payload);
      } else {
        await adminProductService.create(payload);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await adminProductService.remove(id);
      load();
    } catch (err) {
      showError(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-primary">Manage Products</h1>
          <p className="text-sm text-on-surface-variant">{products.length} products</p>
        </div>
        <button type="button" onClick={openCreate}
          className="px-4 py-2 rounded bg-secondary text-on-secondary font-semibold text-sm hover:opacity-90">
          + Add Product
        </button>
      </div>

      {showForm && (
        <div className="bg-surface border border-outline rounded-lg p-5 mb-6">
          <h2 className="font-bold text-primary mb-4">{editing ? 'Edit Product' : 'New Product'}</h2>
          {error && <p className="text-error text-sm mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold">Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold">Brand</label>
              <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold">Price (₹) *</label>
              <input required type="number" min="0" step="0.01" value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold">Discount Price (₹)</label>
              <input type="number" min="0" step="0.01" value={form.discountPrice}
                onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold">Stock *</label>
              <input required type="number" min="0" value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold">Category *</label>
              <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary">
                <option value="">Select</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-semibold">Image URL</label>
              <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://..."
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-semibold">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" disabled={saving}
                className="px-5 py-2 rounded bg-secondary text-on-secondary font-semibold text-sm disabled:opacity-60">
                {saving ? 'Saving…' : editing ? 'Update' : 'Create'}
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="px-5 py-2 rounded border border-outline text-sm font-semibold">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-surface border border-outline rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-surface-container text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Product</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Stock</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-outline">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {p.primaryImageUrl && (
                      <img src={p.primaryImageUrl} alt="" className="w-10 h-10 object-cover rounded" />
                    )}
                    <span className="font-medium line-clamp-1 max-w-[220px]">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-on-surface-variant">{p.categoryName}</td>
                <td className="px-4 py-3 tabular-nums">{formatPrice(p.effectivePrice ?? p.price)}</td>
                <td className="px-4 py-3 tabular-nums">{p.stock}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${p.active ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                    {p.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openEdit(p)} className="text-secondary font-semibold hover:underline">Edit</button>
                    <button type="button" onClick={() => handleDelete(p.id)} className="text-error font-semibold hover:underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm">
        <Link to="/" className="text-secondary hover:underline">← Back to store</Link>
      </p>
    </div>
  );
}
