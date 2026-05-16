import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center px-4 md:px-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-8">
        
        {/* الجانب الأيمن: النصوص والأزرار الترحيبية */}
        <div className="text-right space-y-6 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs md:text-sm font-semibold tracking-wide uppercase animate-bounce">
            🚀 مستقبل التعليم الرقمي الذكي
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            مرحباً بك في منصة تعلم
            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
              Microsoft Teams
            </span>
          </h1>
          
          <p className="text-base md:text-xl text-slate-300 max-w-xl font-light leading-relaxed">
            بيئتك التعليمية المتكاملة المدعومة بأحدث التقنيات لاحتراف إدارة الصفوف الرقمية والفصول الافتراضية بكل ذكاء وكفاءة.
          </p>

          {/* أزرار التحكم المتوهجة */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-start items-center">
            <Link 
              href="/all_subjects" 
              className="relative group/btn w-full sm:w-auto px-8 py-4 font-bold text-white rounded-2xl overflow-hidden shadow-[0_4px_20px_0_rgba(59,130,246,0.3)] hover:shadow-[0_4px_30px_0_rgba(59,130,246,0.5)] transition-all duration-300 active:scale-95 text-center"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 group-hover/btn:opacity-90 transition-opacity" />
              <span className="absolute -inset-px bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-sm opacity-0 group-hover/btn:opacity-50 transition-opacity duration-300" />
              <span className="relative flex items-center justify-center gap-2">
                تصفح المواضيع التعليمية 📚
              </span>
            </Link>

            <Link 
              href="/about" 
              className="w-full sm:w-auto px-8 py-4 bg-white/5 text-indigo-300 font-bold rounded-2xl border border-white/10 shadow-lg hover:bg-white/10 hover:text-white hover:border-indigo-500/50 transition-all duration-300 active:scale-95 text-center"
            >
              حول المنصة ✨
            </Link>
          </div>
        </div>

        {/* الجانب الأيسر: عرض الصورة الإبداعي الفخم */}
        <div className="relative flex items-center justify-center order-1 lg:order-2 group">
          {/* وهج ملون خلفي يتحرك ليعطي عمقاً فخماً للصورة */}
          <div className="absolute w-72 h-72 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-[80px] opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-700" />
          
          {/* الحاوية الزجاجية التي تستدعي الآن كلاس الـ animate-floating من ملف الـ CSS الخارجي */}
          <div className="relative rounded-3xl overflow-hidden border border-white/10 p-3 bg-slate-900/40 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-indigo-500/40 hover:shadow-[0_20px_50px_rgba(79,70,229,0.2)] max-w-md w-full animate-floating">
            
            {/* وسم الصورة الفعلي - يقرأ ملف background.jpg من مجلد public */}
            <img 
              src="/background.jpg" 
              alt="Microsoft Teams Learning Platform" 
              className="w-full h-auto object-cover rounded-2xl grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
            />
            
            {/* تأثير زجاجي خفيف يمر فوق الصورة لحماية الألوان */}
            <div className="absolute inset-3 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none rounded-2xl" />
          </div>
        </div>

      </div>
    </div>
  );
}