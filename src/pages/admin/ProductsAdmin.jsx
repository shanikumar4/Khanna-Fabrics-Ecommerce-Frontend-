import { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../layouts/AdminLayout';
import { getAllProducts, createProduct, updateProduct, deleteProduct } from '../../api/products.api';
import { IMAGE_BASE_URL } from '../../config/constants';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { formatCurrency } from '../../utils/formatCurrency';
import toast from 'react-hot-toast';
import { TrashIcon, PencilIcon, PlusIcon } from '@heroicons/react/24/outline';

const emptyForm = { name: '', description: '', brand: 'Khanna Fabrics', category: '', price: '', stock: '', images: [] };

const ProductsAdmin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [form, setForm]         = useState(emptyForm);
  const [files, setFiles]       = useState([]);
  const [saving, setSaving]     = useState(false);
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllProducts({ limit: 100 });
      setProducts(data.products || data.data || data || []);
    } catch { setProducts([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setFiles([]); setModalOpen(true); };
  const openEdit = (p) => { setEditing(p); setForm({ name: p.name, description: p.description, brand: p.brand, category: p.category, price: p.price, stock: p.stock, images: p.images }); setFiles([]); setModalOpen(true); };

  const handleSave = async () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k !== 'images') fd.append(k, v);
    });
    files.forEach(f => fd.append('images', f));

    setSaving(true);
    try {
      if (editing) {
        await updateProduct(editing._id, fd);
        toast.success('Product updated!');
      } else {
        await createProduct(fd);
        toast.success('Product created!');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save product');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    setDeleting(id);
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      setProducts(p => p.filter(x => x._id !== id));
    } catch { toast.error('Delete failed'); }
    finally { setDeleting(null); }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <Helmet><title>Products — Admin · Khanna Fabrics</title></Helmet>

      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl text-bark">Products</h1>
        <Button onClick={openAdd} size="sm">
          <PlusIcon className="w-4 h-4" /> Add Product
        </Button>
      </div>

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products…"
        className="w-full max-w-sm border border-border rounded-lg px-4 py-2.5 text-sm font-body mb-6 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
      />

      {/* Table */}
      <div className="bg-white rounded-2xl border-hairline overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead className="bg-cream-dark">
              <tr>
                {['Image', 'Name', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-label text-bark-light px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}><td colSpan={7} className="px-5 py-4"><div className="h-4 shimmer-bg rounded w-full" /></td></tr>
                ))
              ) : filtered.map(p => {
                const imgSrc = p.images?.[0]?.startsWith('http') ? p.images[0] : `${IMAGE_BASE_URL}/uploads/${p.images?.[0]}`;
                return (
                  <tr key={p._id} className="hover:bg-cream transition-colors">
                    <td className="px-5 py-4">
                      <div className="w-12 h-14 rounded-lg overflow-hidden bg-cream-dark">
                        {p.images?.[0] && <img src={imgSrc} alt="" className="w-full h-full object-cover" />}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-bark max-w-[200px] truncate">{p.name}</td>
                    <td className="px-5 py-4 text-bark-light">{p.category}</td>
                    <td className="px-5 py-4 font-medium">{formatCurrency(p.price)}</td>
                    <td className="px-5 py-4">
                      <span className={p.stock < 5 ? 'text-danger font-semibold' : 'text-bark'}>{p.stock}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${p.isActive ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(p)} className="p-1.5 rounded hover:bg-cream-dark text-bark-medium" aria-label="Edit"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(p._id)} disabled={deleting === p._id} className="p-1.5 rounded hover:bg-red-50 text-bark-medium hover:text-danger" aria-label="Delete"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Product' : 'Add Product'} className="max-w-2xl">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Product Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="col-span-2" />
          <Input label="Category" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} />
          <Input label="Brand" value={form.brand} onChange={e => setForm(p => ({ ...p, brand: e.target.value }))} />
          <Input label="Price (₹)" type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} />
          <Input label="Stock" type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} />
          <div className="col-span-2 flex flex-col gap-1.5">
            <label className="text-label text-bark-medium">Description</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} className="w-full border border-border rounded-lg px-4 py-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
          </div>
          <div className="col-span-2 flex flex-col gap-1.5">
            <label className="text-label text-bark-medium">Images (max 5)</label>
            <input type="file" accept="image/*" multiple onChange={e => setFiles(Array.from(e.target.files).slice(0, 5))} className="text-sm font-body file:mr-3 file:px-4 file:py-2 file:rounded-lg file:border-0 file:bg-cream-dark file:text-bark file:text-xs file:font-medium" />
            {files.length > 0 && <p className="text-xs text-bark-light">{files.length} file(s) selected</p>}
          </div>
          <div className="col-span-2">
            <Button onClick={handleSave} loading={saving} size="full">{editing ? 'Save Changes' : 'Create Product'}</Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
};

export default ProductsAdmin;
