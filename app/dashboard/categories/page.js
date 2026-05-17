'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import { getCategories } from '@/lib/api';
import { FiGrid } from 'react-icons/fi';

const defaultCats = [
  { _id: '1', name: 'Men Watches', nameAr: 'ساعات رجالية', slug: 'men-watches', icon: '⌚' },
  { _id: '2', name: 'Women Watches', nameAr: 'ساعات نسائية', slug: 'women-watches', icon: '⌚' },
  { _id: '3', name: 'Accessories', nameAr: 'إكسسوارات', slug: 'accessories', icon: '💍' },
  { _id: '4', name: 'Silver', nameAr: 'فضة', slug: 'silver', icon: '✨' },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState(defaultCats);

  useEffect(() => {
    const fetch = async () => {
      try { const res = await getCategories(); setCategories(res.data); } catch (e) {}
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-[#050508]">
      <Sidebar />
      <main className="mr-64 p-8">
        <h1 className="text-3xl font-bold text-white mb-8">الأقسام</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div key={cat._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[#0f0f1a] border border-white/5 hover:border-[#8b5cf6]/20 transition-all text-center">
              <span className="text-4xl block mb-4">{cat.icon || '📦'}</span>
              <h3 className="text-white font-bold text-lg mb-1">{cat.nameAr || cat.name}</h3>
              <p className="text-white/30 text-sm">{cat.slug}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
