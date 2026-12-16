import { useToast } from '../../context/ToastContext';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminCategoryService } from '../../services/productService';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { success, error: showError } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', icon: '', description: '', active: true });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await adminCategoryService.getAll();
      setCategories(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', icon: 'category', description: '', active: true });
    setShowForm(true);
    setError('');
  };

  const openEdit = (c) => {
    setEditing(c);
    setForm({ name: c.name, icon: c.icon || '', description: c.description || '', active: c.active });
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing) {
        await adminCategoryService.update(editing.id, form);
      } else {
        await adminCategoryService.create(form);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this category?')) return;
    try {
      await adminCategoryService.remove(id);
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
          <h1 className="text-xl font-bold text-primary">Manage Categories</h1>
          <p className="text-sm text-on-surface-variant">{categories.length} categories</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin" className="text-sm text-secondary font-semibold hover:underline">← Dashboard</Link>
          <button type="button" onClick={openCreate}
            className="px-4 py-2 rounded bg-secondary text-on-secondary font-semibold text-sm hover:opacity-90">
            + Add Category
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-surface border border-outline rounded-lg p-5 mb-6">
          <h2 className="font-bold text-primary mb-4">{editing ? 'Edit Category' : 'New Category'}</h2>
          {error && <p className="text-error text-sm mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold">Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-semibold">Icon (Material Symbol name)</label>
              <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}
                placeholder="e.g. devices, smartphone"
                className="w-full mt-1 px-3 py-2 border border-outline rounded text-sm outline-none focus:border-primary" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-semibold">Description</label>
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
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
              <th className="px-4 py-3 font-semibold">Icon</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Description</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id} className="border-t border-outline">
                <td className="px-4 py-3">
                  <span className="material-symbols-outlined text-primary">{c.icon || 'category'}</span>
                </td>
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-on-surface-variant">{c.description}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${c.active ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                    {c.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openEdit(c)} className="text-secondary font-semibold hover:underline">Edit</button>
                    <button type="button" onClick={() => handleDelete(c.id)} className="text-error font-semibold hover:underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
