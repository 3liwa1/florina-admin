'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/api';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSave } from 'react-icons/fi';

const emptyProduct = {
  name: '', nameAr: '', description: '', descriptionAr: '', price: '', oldPrice: '',
  category: 'men-watches', images: [''], colors: [], sizes: [], stock: 100,
  rating: 4.5, isFeatured: false, isBestSeller: false, isNewArrival: true,
  brand: '', material: '', gender: 'men', tags: [],
};

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await getProducts({ limit: 100 });
      setProducts(res.data.products);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { ...form, price: Number(form.price), oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined };
      if (editingProduct) {
        await updateProduct(editingProduct._id, data);
      } else {
        await createProduct(data);
      }
      setShowForm(false);
      setEditingProduct(null);
      setForm(emptyProduct);
      fetchProducts();
    } catch (e) { alert(e.response?.data?.message || 'خطأ'); }
    setLoading(false);
  };

  const handleEdit = (p) => {
    setEditingProduct(p);
    setForm({ ...p, images: p.images?.length ? p.images : [''] });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    try { await deleteProduct(id); fetchProducts(); } catch (e) { alert('خطأ في الحذف'); }
  };

  const categoryMap = { 'men-watches': 'ساعات رجالية', 'women-watches': 'ساعات نسائية', 'accessories': 'إكسسوارات', 'silver': 'فضة' };

  return (
    <div className="min-h-screen bg-[#050508]">
      <Sidebar />
      <main className="mr-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">المنتجات</h1>
            <p className="text-white/40">{products.length} منتج</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => { setEditingProduct(null); setForm(emptyProduct); setShowForm(true); }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white font-bold shadow-lg shadow-[#8b5cf6]/20">
            <FiPlus /> إضافة منتج
          </motion.button>
        </div>

        {/* Products Table */}
        <div className="rounded-2xl bg-[#0f0f1a] border border-white/5 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-right text-white/40 text-sm font-medium p-4">المنتج</th>
                <th className="text-right text-white/40 text-sm font-medium p-4">القسم</th>
                <th className="text-right text-white/40 text-sm font-medium p-4">السعر</th>
                <th className="text-right text-white/40 text-sm font-medium p-4">التقييم</th>
                <th className="text-right text-white/40 text-sm font-medium p-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <motion.tr key={p._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.images?.[0]} alt="" className="w-12 h-12 rounded-lg object-cover bg-white/5" />
                      <div>
                        <p className="text-white font-medium text-sm">{p.nameAr || p.name}</p>
                        <p className="text-white/30 text-xs">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4"><span className="text-white/50 text-sm">{categoryMap[p.category]}</span></td>
                  <td className="p-4"><span className="text-[#8b5cf6] font-bold">{p.price} د.ل</span></td>
                  <td className="p-4"><span className="text-[#d4af37] text-sm">⭐ {p.rating}</span></td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(p)} className="w-8 h-8 rounded-lg bg-[#8b5cf6]/10 text-[#8b5cf6] flex items-center justify-center hover:bg-[#8b5cf6]/20">
                        <FiEdit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20">
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="text-center py-16 text-white/30">لا توجد منتجات بعد</div>
          )}
        </div>

        {/* Product Form Modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
              <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0f0f1a] rounded-2xl border border-white/10 p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">{editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}</h2>
                  <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/50">
                    <FiX size={18} />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-sm mb-1">اسم المنتج (إنجليزي)</label>
                      <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/50 text-sm mb-1">اسم المنتج (عربي)</label>
                      <input type="text" value={form.nameAr} onChange={e => setForm({...form, nameAr: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-sm mb-1">الوصف</label>
                    <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} required
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm resize-none" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-white/50 text-sm mb-1">السعر</label>
                      <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/50 text-sm mb-1">السعر القديم</label>
                      <input type="number" value={form.oldPrice || ''} onChange={e => setForm({...form, oldPrice: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/50 text-sm mb-1">القسم</label>
                      <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm">
                        <option value="men-watches" className="bg-[#0f0f1a]">ساعات رجالية</option>
                        <option value="women-watches" className="bg-[#0f0f1a]">ساعات نسائية</option>
                        <option value="accessories" className="bg-[#0f0f1a]">إكسسوارات</option>
                        <option value="silver" className="bg-[#0f0f1a]">فضة</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-sm mb-1">العلامة التجارية</label>
                      <input type="text" value={form.brand || ''} onChange={e => setForm({...form, brand: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/50 text-sm mb-1">الجنس</label>
                      <select value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm">
                        <option value="men" className="bg-[#0f0f1a]">رجالي</option>
                        <option value="women" className="bg-[#0f0f1a]">نسائي</option>
                        <option value="unisex" className="bg-[#0f0f1a]">للجنسين</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-sm mb-1">روابط الصور (رابط واحد في كل سطر)</label>
                    <textarea rows={3} value={form.images?.join('\n')} onChange={e => setForm({...form, images: e.target.value.split('\n').filter(Boolean)})}
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white outline-none text-sm resize-none"
                      placeholder="https://example.com/image1.jpg" />
                  </div>
                  <div className="flex items-center gap-4">
                    {['isFeatured','isBestSeller','isNewArrival'].map(key => (
                      <label key={key} className="flex items-center gap-2 text-white/50 text-sm cursor-pointer">
                        <input type="checkbox" checked={form[key]} onChange={e => setForm({...form, [key]: e.target.checked})}
                          className="accent-[#8b5cf6]" />
                        {{ isFeatured: 'مميز', isBestSeller: 'الأكثر مبيعاً', isNewArrival: 'وصل حديثاً' }[key]}
                      </label>
                    ))}
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white font-bold flex items-center justify-center gap-2 mt-4">
                    {loading ? '...' : <><FiSave /> {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}</>}
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
