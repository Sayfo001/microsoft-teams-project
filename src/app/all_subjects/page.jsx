'use client';

import Link from 'next/link';

// قائمة الموضوعات مضافاً إليها مسارات الصور المصغرة والعناوين بالتفصيل بناءً على تحليل المحتوى
const subjects = [
  {
    id: 'intro',
    num: '1#',
    title: 'المقدمة التمهيدية',
    desc: 'إدراك الأهمية التربوية والتقنية لاستخدام منصات التعاون الرقمي.',
    image: '/subjects/intro.png', // يمكنك استخدام صورة الدرس الأول كمقدمة أو صورة تعبيرية
    link: '/intro'
  },
  {
    id: 'subject1',
    num: '2#',
    title: 'الموضوع الأول: الواجهة والإنشاء',
    desc: 'فتح الواجهة الرئيسية لـ Microsoft Teams وإنشاء فريق (Class) بنجاح.',
    image: '/subjects/subject1.png',
    link: '/subject1'
  },
  {
    id: 'subject2',
    num: '3#',
    title: 'الموضوع الثاني: التواصل والمحادثات',
    desc: 'استخدام أدوات الدردشة وتبويب Posts لإرسال الرسائل التعليمية والتفاعل.',
    image: '/subjects/subject2.png',
    link: '/subject2'
  },
  {
    id: 'subject3',
    num: '4#',
    title: 'الموضوع الثالث: الواجبات (Assignments)',
    desc: 'خطوات إنشاء واجب جديد وتحديده للطلاب ورصد الدرجات التقييمية.',
    image: '/subjects/subject3.png',
    link: '/subject3'
  },
  {
    id: 'subject4',
    num: '5#',
    title: 'الموضوع الرابع: الاجتماعات (Meetings)',
    desc: 'جدولة حصة أونلاين مباشرة عبر Calendar وإرسال الروابط للطلاب.',
    image: '/subjects/subject4.png',
    link: '/subject4'
  },
  {
    id: 'subject5',
    num: '6#',
    title: 'الموضوع الخامس: مشاركة الملفات',
    desc: 'رفع وإدارة الملفات الرقمية والمناهج التعليمية عبر تبويب Files.',
    image: '/subjects/subject5.png',
    link: '/subject5'
  },
  {
    id: 'subject6',
    num: '7#',
    title: 'الموضوع السادس: التفاعل بالوسائط',
    desc: 'استخدام السبورة البيضاء ومشاركة الشاشة والفيديوهات أثناء الشرح الحي.',
    image: '/subjects/subject6.png',
    link: '/subject6'
  },
  {
    id: 'subject7',
    num: '8#',
    title: 'الموضوع السابع: التقييم وتحليل الأداء',
    desc: 'متابعة نتائج الطلاب واستخراج تقارير الأداء وتصدير الدرجات بسهولة.',
    image: '/subjects/subject7.png',
    link: '/subject7'
  }
];

export default function AllSubjectsPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 text-right" dir="rtl">
      {/* رأس الصفحة المتناسق مع السكرين شوت */}
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-white">
          قائمة تحليل محتوى Microsoft Teams
        </h1>
        <p className="text-slate-400 text-sm md:text-base font-light max-w-2xl mx-auto">
          خريطة تعليمية متكاملة للانتقال بمهاراتك البرمجية والتربوية من البداية وحتى الاحتراف.
        </p>
      </div>

      {/* شبكة عرض كروت الدروس (Grid) المحدثة بالصور المصغرة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {subjects.map((sub) => (
          <div 
            key={sub.id} 
            className="group backdrop-blur-xl bg-slate-900/40 border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 flex flex-col h-full"
          >
            {/* الجزء الخاص بالصورة المصغرة للدرس */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-slate-950">
              <img 
                src={sub.image} 
                alt={sub.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.target.src = "https://placehold.co/600x340/0f172a/ffffff?text=Teams+Module"; }}
              />
              {/* شارة رقم المحور أو الترقيم فوق الصورة */}
              <span className="absolute top-3 right-3 px-3 py-1 bg-slate-900/80 border border-white/10 backdrop-blur-md rounded-xl text-xs font-mono text-indigo-400">
                {sub.num}
              </span>
            </div>

            {/* تفاصيل الكرت والنصوص */}
            <div className="p-6 flex flex-col flex-grow space-y-4">
              <div className="space-y-2 flex-grow">
                <h3 className="text-white font-black text-xl group-hover:text-indigo-400 transition-colors duration-300 leading-tight">
                  {sub.title}
                </h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed line-clamp-3">
                  {sub.desc}
                </p>
              </div>

              {/* رابط الانتقال للدرس */}
              <div className="pt-4 border-t border-white/5">
                <Link 
                  href={sub.link}
                  className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 font-bold transition group/btn"
                >
                  تصفح المحتوى والخطوات 
                  <span className="group-hover/btn:-translate-x-1 transition-transform duration-300 block">←</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}