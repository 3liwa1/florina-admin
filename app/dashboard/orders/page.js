'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import { getOrders, updateOrderStatus } from '@/lib/api';
import { FiCheck, FiX, FiTruck, FiEye, FiClock } from 'react-icons/fi';

const statusConfig = {
  pending: { label: 'قيد الانتظار', color: '#f59e0b', bg: '#f59e0b20' },
  confirmed: { label: 'مؤكد', color: '#8b5cf6', bg: '#8b5cf620' },
  processing: { label: 'جاري التجهيز', color: '#3b82f6', bg: '#3b82f620' },
  shipped: { label: 'تم الشحن', color: '#06b6d4', bg: '#06b6d420' },
  delivered: { label: 'تم التوصيل', color: '#22c55e', bg: '#22c55e20' },
  cancelled: { label: 'ملغي', color: '#ef4444', bg: '#ef444420' },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      const params = filter ? { status: filter } : {};
      const res = await getOrders(params);
      setOrders(res.data.orders);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, { status: newStatus });
      fetchOrders();
    } catch (e) { alert('خطأ في تحديث الحالة'); }
  };

  return (
    <div className="min-h-screen bg-[#050508]">
      <Sidebar />
      <main className="mr-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">الطلبات</h1>
            <p className="text-white/40">{orders.length} طلب</p>
          </div>
          <div className="flex gap-2">
            {[{ l: 'الكل', v: '' }, { l: 'انتظار', v: 'pending' }, { l: 'مؤكدة', v: 'confirmed' }, { l: 'ملغية', v: 'cancelled' }].map(f => (
              <button key={f.v} onClick={() => setFilter(f.v)}
                className={`px-4 py-2 rounded-xl text-sm ${filter === f.v ? 'bg-[#8b5cf6] text-white' : 'bg-white/5 text-white/40 border border-white/5'}`}>
                {f.l}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {orders.map((order, i) => {
            const status = statusConfig[order.status] || statusConfig.pending;
            return (
              <motion.div key={order._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="p-5 rounded-2xl bg-[#0f0f1a] border border-white/5 hover:border-[#8b5cf6]/10 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <span className="text-white font-bold">{order.orderNumber}</span>
                    <span className="px-3 py-1 rounded-lg text-xs font-bold" style={{ background: status.bg, color: status.color }}>
                      {status.label}
                    </span>
                  </div>
                  <span className="text-white/30 text-sm">{new Date(order.createdAt).toLocaleDateString('ar-LY')}</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm">
                  <div><span className="text-white/30">العميل: </span><span className="text-white">{order.customer?.name}</span></div>
                  <div><span className="text-white/30">الهاتف: </span><span className="text-white">{order.customer?.phone}</span></div>
                  <div><span className="text-white/30">العنوان: </span><span className="text-white">{order.customer?.address}</span></div>
                  <div><span className="text-white/30">الإجمالي: </span><span className="text-[#d4af37] font-bold">{order.totalPrice} د.ل</span></div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  {order.items?.map((item, j) => (
                    <span key={j} className="px-2 py-1 rounded-lg bg-white/5 text-white/50">{item.productName} x{item.quantity}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                  <span className="text-white/30 text-sm">تغيير الحالة:</span>
                  {['confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                    <button key={s} onClick={() => handleStatusChange(order._id, s)}
                      disabled={order.status === s}
                      className={`px-3 py-1 rounded-lg text-xs transition-all ${
                        order.status === s ? 'opacity-30 cursor-default' : 'hover:opacity-80 cursor-pointer'
                      }`}
                      style={{ background: statusConfig[s].bg, color: statusConfig[s].color }}>
                      {statusConfig[s].label}
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
          {orders.length === 0 && (
            <div className="text-center py-20 text-white/30">
              <FiClock size={48} className="mx-auto mb-4 opacity-30" />
              <p>لا توجد طلبات</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
