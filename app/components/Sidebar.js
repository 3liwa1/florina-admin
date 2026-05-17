'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FiHome, FiPackage, FiShoppingCart, FiGrid, FiLogOut, FiBell } from 'react-icons/fi';

const links = [
  { name: 'الرئيسية', href: '/dashboard', icon: <FiHome size={20} /> },
  { name: 'المنتجات', href: '/dashboard/products', icon: <FiPackage size={20} /> },
  { name: 'الطلبات', href: '/dashboard/orders', icon: <FiShoppingCart size={20} /> },
  { name: 'الأقسام', href: '/dashboard/categories', icon: <FiGrid size={20} /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    router.push('/');
  };

  return (
    <aside className="fixed top-0 right-0 w-64 h-full bg-[#0a0a12] border-l border-white/5 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#d4af37] flex items-center justify-center text-white font-bold text-lg">F</div>
          <div>
            <h2 className="text-white font-bold">Florina</h2>
            <p className="text-[10px] text-[#8b5cf6] tracking-widest">ADMIN PANEL</p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-2">
        {links.map(link => {
          const isActive = pathname === link.href;
          return (
            <Link key={link.href} href={link.href}>
              <motion.div whileHover={{ x: -4 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-l from-[#8b5cf6]/20 to-transparent text-[#8b5cf6] border-r-2 border-[#8b5cf6]'
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}>
                {link.icon}
                {link.name}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/5">
        <button onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all">
          <FiLogOut size={20} /> تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
