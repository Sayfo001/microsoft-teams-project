import Link from 'next/link';

export default function Introduction() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 animate-in fade-in duration-500 text-right">
      <Link href="/all_subjects" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:bg-white/10 hover:text-white transition mb-6">
        ← العودة لقائمة المحتويات
      </Link>

      <article className="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl space-y-6">
        <div className="space-y-2 border-b border-white/10 pb-4">
          <span className="text-xs font-bold text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-md">مدخل تربوي</span>
          <h1 className="text-2xl md:text-4xl font-black text-white">Microsoft Teams (مقدمة تمهيدية)</h1>
        </div>

        <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-r-4 border-blue-500 p-4 rounded-xl">
          <h3 className="text-white font-bold mb-1">🎯 الهدف السلوكي المستهدف:</h3>
          <p className="text-slate-300 text-sm md:text-base font-light">يُدرك الأهمية التربوية والتقنية لاستخدام منصات التواصل والتعاون في العملية التعليمية.</p>
        </div>

        <div className="text-slate-300 font-light leading-relaxed text-base md:text-lg space-y-4">
          <p>
            في عصر التحول الرقمي، أصبح من الضروري أن يمتلك المعلم أدوات حديثة تمكنه من إدارة العملية التعليمية بكفاءة. يُعد برنامج <strong>Microsoft Teams</strong> من أهم المنصات التعليمية التي توفر بيئة متكاملة للتواصل بين المعلم والطلاب.
          </p>
          <p>
            تتميز المنصة بقدرتها على إتاحة إنشاء فصول افتراضية، مشاركة المحتوى، عقد الاجتماعات، وتقييم الطلاب بسهولة تامة. من خلال هذا التطبيق، سنتعلم كيفية استخدام Teams خطوة بخطوة من البداية وحتى الاحتراف في إدارة الصفوف الرقمية.
          </p>
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-white/10 mt-8">
          <span className="text-slate-500 text-sm">البداية</span>
          <Link href="/subject1" className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 transition">الموضوع الأول ←</Link>
        </div>
      </article>
    </div>
  );
}