'use client';

import Link from 'next/link';

export default function Subject3() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 animate-in fade-in duration-500 text-right">
      <Link href="/all_subjects" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/10 hover:text-white transition mb-6">
        ← العودة لقائمة المحتويات
      </Link>

      <article className="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl space-y-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <div className="space-y-6 order-2 lg:order-1">
          <div className="space-y-2 border-b border-white/10 pb-4">
            <span className="text-xs font-bold text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-md">المحور الثالث</span>
            <h1 className="text-2xl md:text-3xl font-black text-white">الموضوع الثالث: الواجبات (Assignments)</h1>
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-r-4 border-indigo-500 p-4 rounded-xl">
            <h3 className="text-white font-bold mb-1 text-sm md:text-base">🎯 الهدف السلوكي المستهدف:</h3>
            <p className="text-slate-300 text-xs md:text-sm font-light">ينشئ واجبًا تعليمياً منظماً ويحدده للطلاب المستهدفين في الصف.</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">📝 خطوات تصميم وإنشاء واجب رقمي:</h3>
            <ul className="space-y-3 pr-4 text-slate-300 font-light list-none text-xs md:text-sm leading-relaxed">
              <li className="flex items-start gap-2">🔹 <span>ادخل أولاً إلى التبويب الرئيسي الخاص بالواجبات <strong className="text-indigo-400">"Assignments"</strong>.</span></li>
              <li className="flex items-start gap-2">🔹 <span>اضغط على زر التحكم <strong className="text-white">"Create"</strong> ثم اختر منها أمر <strong className="text-white">"Assignment"</strong>.</span></li>
              <li className="flex items-start gap-2">🔹 <span>قم بكتابة عنوان الواجب بدقة متبوعاً بالتعليمات والإرشادات اللازمة للحل.</span></li>
              <li className="flex items-start gap-2">🔹 <span>يمكنك إرفاق ملف خارجي مساعد، ورقة عمل، أو صورة توضيحية إن لزم الأمر.</span></li>
              <li className="flex items-start gap-2">🔹 <span>حدد الدرجة الكلية المستحقة للتقييم والتصحيح (مثلاً: 10 درجات).</span></li>
              <li className="flex items-start gap-2">🔹 <span>أخيراً، اضغط على زر التكليف المستهدف <strong className="text-emerald-400">"Assign"</strong> لإرسال الواجب فوراً.</span></li>
            </ul>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-2">
          <span className="text-xs font-bold text-slate-400 block mb-1">📸 الشاشة التوضيحية للدرس:</span>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 p-2 bg-slate-950/40 group shadow-xl transition-all duration-300 hover:border-indigo-500/30">
            <img 
              src="/subjects/subject3.png" 
              alt="شرح إعداد الواجبات" 
              className="w-full h-auto object-cover rounded-xl grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.01] transition-all duration-500"
              onError={(e) => { e.target.src = "https://placehold.co/600x400/0f172a/ffffff?text=Subject+3+Image"; }}
            />
          </div>
        </div>

      </article>

      <div className="flex justify-between items-center max-w-5xl mx-auto pt-6 mt-4">
        <Link href="/subject2" className="px-4 py-2 rounded-xl bg-white/5 text-slate-400 text-sm hover:bg-white/10 transition">← السابق</Link>
        <Link href="/subject4" className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg transition">الموضوع الرابع ←</Link>
      </div>
    </div>
  );
}