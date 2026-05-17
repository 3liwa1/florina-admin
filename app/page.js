'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { login } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login({ email, password });
      localStorage.setItem('admin_token', res.data.token);
      localStorage.setItem('admin_user', JSON.stringify(res.data.admin));
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'بيانات تسجيل الدخول غير صحيحة');
    }
    setLoading(false);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-primary flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card p-10 rounded-2xl shadow-custom border-custom border"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary text-primary rounded-xl mx-auto mb-6 flex items-center justify-center text-3xl font-bold shadow-sm border border-custom">
            F
          </div>
          <h1 className="text-2xl font-bold mb-2 text-primary">تسجيل الدخول</h1>
          <p className="text-muted text-sm">مرحباً بك في لوحة تحكم متجر فلورينا</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 text-red-600 dark:text-red-400 text-sm flex items-center gap-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-secondary text-sm font-medium mb-2">البريد الإلكتروني</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="input-premium"
              dir="ltr"
              placeholder="admin@florina.com" 
              required 
            />
          </div>
          
          <div>
            <label className="block text-secondary text-sm font-medium mb-2">كلمة المرور</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className="input-premium font-mono"
              dir="ltr"
              placeholder="••••••••" 
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-premium mt-6"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : null}
            {loading ? 'جاري التحقق...' : 'دخول'}
          </button>
        </form>

        <p className="text-muted text-xs text-center mt-8">Florina Store Admin Panel © 2026</p>
      </motion.div>
    </div>
  );
}
