'use client';

import Link from 'next/link';

export default function Subject7() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 animate-in fade-in duration-500 text-right">
      <Link href="/all_subjects" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/10 hover:text-white transition mb-6">
        ← العودة لقائمة المحتويات
      </Link>

      <article className="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl space-y-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <div className="space-y-6 order-2 lg:order-1">
          <div className="space-y-2 border-b border-white/10 pb-4">
            <span className="text-xs font-bold text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-md">المحور السابع والأخير</span>
            <h1 className="text-2xl md:text-3xl font-black text-white">الموضوع السابع: التقييم وتحليل الأداء</h1>
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-r-4 border-indigo-500 p-4 rounded-xl">
            <h3 className="text-white font-bold mb-1 text-sm md:text-base">🎯 الهدف السلوكي المستهدف:</h3>
            <p className="text-slate-300 text-xs md:text-sm font-light">يتابع أداء الطلاب بانتظام ويستخرج كشوف الدرجات والنتائج النهائية بدقة.</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">📊 تتبع التقدم ورصد التقييمات الشاملة:</h3>
            <ul className="space-y-3 pr-4 text-slate-300 font-light list-disc list-inside text-xs md:text-sm leading-relaxed">
              <li>قم بالولوغ المباشر إلى لوحة تحكم التكليفات عبر الدخول إلى خيار <strong className="text-indigo-400">"Assignments"</strong>.</li>
              <li>ستعرض لك المنصة كشفاً تفصيلياً يحتوي على درجات الطلاب المسجلة لكل واجب تم تصحيحه.</li>
              <li>يمكنك تحديد حالة التفاعل بدقة لمعرفة الطلاب الذين قاموا بالتسليم ومن لم يقم بالتسليم بعد.</li>
              <li>توفر المنصة إمكانية تصدير كافة ملفات ورصد الدرجات والنتائج بالكامل لتحليلها عبر الإكسيل بسهولة.</li>
            </ul>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-2">
          <span className="text-xs font-bold text-slate-400 block mb-1">📸 الشاشة التوضيحية للدرس:</span>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 p-2 bg-slate-950/40 group shadow-xl transition-all duration-300 hover:border-indigo-500/30">
            <img 
              src="/subjects/subject7.png" 
              alt="شرح رصد التقييمات والتحليل النهائي" 
              className="w-full h-auto object-cover rounded-xl grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.01] transition-all duration-500"
              onError={(e) => { e.target.src = "https://placehold.co/600x400/0f172a/ffffff?text=Subject+7+Image"; }}
            />
          </div>
        </div>

      </article>

      <div className="flex justify-between items-center max-w-5xl mx-auto pt-6 mt-4">
        <Link href="/subject6" className="px-4 py-2 rounded-xl bg-white/5 text-slate-400 text-sm hover:bg-white/10 transition">← السابق</Link>
        <Link href="/exam" className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition"> الانتقال للاختبار النهائي 🔥</Link>
      </div>
    </div>
  );
}