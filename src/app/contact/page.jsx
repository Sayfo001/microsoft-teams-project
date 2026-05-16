'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا تقدر تضيف منطق إرسال البيانات إذا لزم الأمر
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-12 animate-in fade-in duration-500 text-right">
      <div className="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl space-y-8">
        
        {/* رأس الصفحة */}
        <div className="text-center space-y-2 border-b border-white/10 pb-6">
          <div className="w-16 h-16 bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 rounded-full flex items-center justify-center text-3xl mx-auto shadow-lg mb-2">
            ✉️
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-white">اتصل بنا</h1>
          <p className="text-slate-400 text-sm md:text-base font-light">يسعدنا استقبال استفساراتكم وآرائكم لتطوير المنصة التعليمية</p>
        </div>

        {/* رسالة نجاح الإرسال */}
        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-center space-y-3 animate-in zoom-in duration-300">
            <span className="text-4xl block">✨</span>
            <h3 className="text-lg font-bold">تم إرسال رسالتك بنجاح!</h3>
            <p className="text-slate-400 text-sm font-light">شكرًا لتواصلك معنا، سنقوم بالرد عليك في أقرب وقت ممكن.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-2 text-xs text-indigo-400 underline hover:text-indigo-300 transition"
            >
              إرسال رسالة أخرى
            </button>
          </div>
        ) : (
          /* فورم الاتصال المصلح */
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 block">الاسم بالكامل :</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أدخل اسمك هنا..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950/40 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition text-right"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 block">البريد الإلكتروني :</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-950/40 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition text-left ltr"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 block">نص الرسالة :</label>
              <textarea
                required
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="اكتب استفسارك أو اقتراحك هنا..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950/40 border border-white/10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition text-right resize-none"
              ></textarea>
            </div>

            {/* زر الإرسال */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-xl shadow-indigo-600/10 transition-all duration-300 active:scale-[0.99]"
              >
                إرسال الرسالة الآن 🚀
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}