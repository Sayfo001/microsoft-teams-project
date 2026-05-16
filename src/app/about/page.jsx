export default function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 animate-in fade-in duration-500 text-right">
      <div className="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl space-y-6">
        <h1 className="text-2xl md:text-4xl font-black text-white border-b border-white/10 pb-4">✨ حول منصتنا التعليمية</h1>
        <p className="text-slate-300 font-light leading-relaxed text-sm md:text-base">
          تم إنشاء هذه المنصة كبيئة تعلم إلكترونية متطورة مخصصة لمساعدة الطلاب والمعلمين على إتقان مهارات التفاعل الرقمي وإدارة الصفوف عبر نظام <span className="text-indigo-400 font-bold">Microsoft Teams</span> بكفاءة متناهية.
        </p>
        <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
          <h3 className="text-white font-bold">🌟 مميزات البيئة الرقمية:</h3>
          <ul className="list-disc list-inside text-slate-400 space-y-1 font-light text-xs md:text-sm">
            <li>تحليل متكامل للمحتوى الدراسي مدعوم ببيانات دقيقة وعلمية.</li>
            <li>أنظمة واجهات تفاعلية تدعم نمط العرض المظلم والشفاف المريح للعين.</li>
            <li>اختبارات تفاعلية ذكية لقياس مستوى تحصيل نواتج التعلم بشكل فوري.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}