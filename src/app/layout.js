'use client'; // تفعيل نظام العميل لمراقبة السكرول بالمتصفح

import './globals.css';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function RootLayout({ children }) {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        // إذا كان المستخدم يعمل سكرول لتحت، يخفي الشريط. وإذا كان يرفع لفوق، يظهره.
        if (window.scrollY > lastScrollY && window.scrollY > 80) {
          setShowHeader(false); // إخفاء
        } else {
          setShowHeader(true); // إظهار
        }
        // تحديث مكان السكرول الحالي
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);

    // تنظيف الحدث عند إغلاق الصفحة
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className="flex flex-col min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white antialiased overflow-x-hidden">
        
        {/* تأثيرات الإضاءة الخلفية المتحركة */}
        <div className="fixed inset-0 bg-radial from-indigo-950/50 via-slate-900 to-slate-950 -z-50" />
        <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-50 animate-pulse duration-[6000ms]" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] -z-50 animate-pulse duration-[8000ms]" />

        {/* الشريط العلوي الذكي مع تأثيرات الأنيميشن الانتقالية الحركية */}
        <header 
          className={`fixed top-4 left-0 right-0 z-50 mx-auto w-[92%] max-w-7xl backdrop-blur-md bg-slate-900/60 border border-slate-800/60 rounded-2xl shadow-2xl transition-all duration-500 ease-in-out ${
            showHeader ? 'transform translate-y-0 opacity-100' : 'transform -translate-y-24 opacity-0 pointer-events-none'
          }`}
        >
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            
            {/* اللوجو - تم إعادة تأثير التوهج (The Glow Effect) وإصلاحه ليعمل كرابط مباشر ومستجيب تماماً للضغط */}
<Link href="/" className="relative group flex items-center gap-2 cursor-pointer z-50">
  
  {/* وسم التأثير (توهج وهج زجاجي خلفي) - يظهر بشكل ناعم ويلمع ببطء */}
  <span className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur-md opacity-30 group-hover:opacity-60 transition duration-500 select-none animate-pulse" />
  
  {/* الاسم الفعلي - يحافظ على تدرجه اللوني المميز */}
  <span className="relative text-xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent select-none">
    TEAMS <span className="text-white font-light">💡 SAYFO</span>
  </span>
</Link>
            
            {/* روابط التنقل */}
            <nav className="flex gap-1 md:gap-4 font-medium text-sm md:text-base">
              {[
                { name: 'الرئيسية', path: '/' },
                { name: 'الاختبارات 🔥', path: '/exam' },
                { name: 'حول المنصة', path: '/about' },
                { name: 'اتصل بنا', path: '/contact' }
              ].map((link) => (
                <Link 
                  key={link.path} 
                  href={link.path} 
                  className="relative px-4 py-2 text-slate-300 hover:text-white transition duration-300 rounded-xl hover:bg-white/5 group"
                >
                  {link.name}
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {/* محتوى الصفحة - تم إضافة حشوة علوية pt-28 لكي لا يختفي أول المحتوى تحت الهيدر المثبت */}
        <main className="flex-grow container mx-auto px-4 pt-28 pb-12 z-10">
          {children}
        </main>

        {/* تذييل الصفحة */}
        <footer className="w-full bg-slate-950/80 backdrop-blur-md border-t border-slate-900 text-slate-400 text-center py-6 mt-auto">
          <p className="text-sm tracking-widest font-light">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} | تم هندستها وتطويرها بكل شغف بواسطة{' '}
            <span className="font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
              SAYFO
            </span>
          </p>
        </footer>
      </body>
    </html>
  );
}