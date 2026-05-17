'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import { getOrderStats, getProducts } from '@/lib/api';
import { FiPackage, FiShoppingCart, FiDollarSign, FiTrendingUp, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const sampleStats = {
  totalOrders: 156, confirmedOrders: 120, pendingOrders: 24, cancelledOrders: 12,
  deliveredOrders: 95, todayOrders: 8, totalRevenue: 185000, monthlyRevenue: 45000,
  last7Days: [
    { date: '2026-05-07', orders: 5 }, { date: '2026-05-08', orders: 8 },
    { date: '2026-05-09', orders: 12 }, { date: '2026-05-10', orders: 6 },
    { date: '2026-05-11', orders: 15 }, { date: '2026-05-12', orders: 10 },
    { date: '2026-05-13', orders: 8 },
  ],
};

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState(sampleStats);
  const [productCount, setProductCount] = useState(15);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) { router.push('/'); return; }
    const fetchData = async () => {
      try {
        const [statsRes, productsRes] = await Promise.all([getOrderStats(), getProducts({ limit: 1 })]);
        setStats(statsRes.data);
        setProductCount(productsRes.data.total);
      } catch (e) { /* use sample */ }
    };
    fetchData();
  }, [router]);

  const cards = [
    { title: 'إجمالي الطلبات', value: stats.totalOrders, icon: <FiShoppingCart size={24} />, color: '#8b5cf6', bg: '#8b5cf620' },
    { title: 'طلبات اليوم', value: stats.todayOrders, icon: <FiClock size={24} />, color: '#3b82f6', bg: '#3b82f620' },
    { title: 'الإيرادات الكلية', value: `${stats.totalRevenue.toLocaleString()} د.ل`, icon: <FiDollarSign size={24} />, color: '#d4af37', bg: '#d4af3720' },
    { title: 'إيرادات الشهر', value: `${stats.monthlyRevenue.toLocaleString()} د.ل`, icon: <FiTrendingUp size={24} />, color: '#22c55e', bg: '#22c55e20' },
    { title: 'المنتجات', value: productCount, icon: <FiPackage size={24} />, color: '#a855f7', bg: '#a855f720' },
    { title: 'مؤكدة', value: stats.confirmedOrders, icon: <FiCheckCircle size={24} />, color: '#22c55e', bg: '#22c55e20' },
    { title: 'قيد الانتظار', value: stats.pendingOrders, icon: <FiClock size={24} />, color: '#f59e0b', bg: '#f59e0b20' },
    { title: 'ملغية', value: stats.cancelledOrders, icon: <FiXCircle size={24} />, color: '#ef4444', bg: '#ef444420' },
  ];

  return (
    <div className="min-h-screen bg-[#050508]">
      <Sidebar />
      <main className="mr-64 p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-2">لوحة التحكم</h1>
          <p className="text-white/40 mb-8">مرحباً بك في لوحة تحكم فلورينا ✨</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl bg-[#0f0f1a] border border-white/5 hover:border-[#8b5cf6]/20 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: card.bg, color: card.color }}>
                  {card.icon}
                </div>
              </div>
              <p className="text-white/40 text-sm mb-1">{card.title}</p>
              <p className="text-white text-2xl font-bold">{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-[#0f0f1a] border border-white/5 mb-8">
          <h2 className="text-white font-bold text-lg mb-6">الطلبات - آخر 7 أيام</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={stats.last7Days}>
                <defs>
                  <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="date" stroke="#ffffff30" tick={{ fontSize: 12 }} />
                <YAxis stroke="#ffffff30" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: '#0f0f1a', border: '1px solid #8b5cf620', borderRadius: 12, color: '#fff' }} />
                <Area type="monotone" dataKey="orders" stroke="#8b5cf6" fill="url(#colorOrders)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
