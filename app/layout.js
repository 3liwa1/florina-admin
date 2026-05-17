import './globals.css';

export const metadata = {
  title: 'Florina Admin | لوحة التحكم',
  description: 'لوحة تحكم متجر فلورينا',
};

import { ThemeProvider } from '@/lib/ThemeContext';
import ThemeToggle from '@/components/ThemeToggle';

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased text-primary bg-primary transition-colors duration-300">
        <ThemeProvider>
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
