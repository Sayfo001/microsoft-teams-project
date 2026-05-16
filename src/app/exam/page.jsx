'use client';

import { useState } from 'react';
import Link from 'next/link';

const examQuestions = [
  { id: 1, q: "ما هو الخيار المخصص لإنشاء فصل دراسي جديد متكامل داخل منصة Teams؟", options: ["Staff", "Class", "PLC", "Other"], answer: "Class" },
  { id: 2, q: "أي التبويبات التالية تستخدمه كمعلم لإرسال منشور عام أو كتابة سؤال نقاشي للطلاب؟", options: ["Files", "Assignments", "Posts", "Calendar"], answer: "Posts" },
  { id: 3, q: "لحساب رصد الدرجات وتكليف الطلاب بأوراق عمل وتقييمها، نتوجه إلى علامة تبويب:", options: ["Calendar", "Assignments", "Chat", "Wiki"], answer: "Assignments" },
  { id: 4, q: "الأداة والتبويب المثالي لجدولة الحصص الدراسية المباشرة (أونلاين) هو:", options: ["Files", "Calls", "Posts", "Calendar"], answer: "Calendar" },
];

export default function ExamPage() {
  const [started, setStarted] = useState(false); // حالة لبدء الاختبار
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId, option) => {
    if (submitted) return;
    setAnswers({ ...answers, [qId]: option });
  };

  const handleSubmit = () => {
    let totalScore = 0;
    examQuestions.forEach((item) => {
      if (answers[item.id] === item.answer) {
        totalScore += 25; // 4 أسئلة، كل سؤال بـ 25 درجة لتصبح النتيجة الكلية من 100
      }
    });
    setScore(totalScore);
    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 animate-in fade-in duration-500 text-right">
      <div className="backdrop-blur-xl bg-slate-900/40 border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl space-y-8">
        
        {/* 1. شاشة الترحيب والجاهزية قبل بدء الاختبار */}
        {!started && (
          <div className="text-center space-y-6 py-10 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 rounded-full flex items-center justify-center text-4xl mx-auto shadow-lg shadow-indigo-500/5">
              📝
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl md:text-3xl font-black text-white">🏆 هل أنت جاهز لبدء الاختبار؟</h1>
              <p className="text-slate-400 text-sm md:text-base font-light max-w-md mx-auto leading-relaxed">
                يحتوي هذا الاختبار على أسئلة قياس مستوى شاملة بناءً على ما تم دراسته في دليلك التعليمي لمنصة Microsoft Teams.
              </p>
            </div>
            <div className="bg-white/5 border border-white/5 rounded-xl p-4 max-w-sm mx-auto text-xs md:text-sm text-slate-300 space-y-2 font-light">
              <p>📌 عدد الأسئلة: 4 أسئلة تفاعلية</p>
              <p>🎯 الدرجة الكلية: 100 درجة (25 لكل سؤال)</p>
            </div>
            <button
              onClick={() => setStarted(true)}
              className="px-12 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all duration-300 active:scale-95 text-base w-full sm:w-auto"
            >
              نعم، أنا جاهز وابدأ الاختبار الآن 🚀
            </button>
          </div>
        )}

        {/* رأس الصفحة للأسئلة (يظهر فقط أثناء الحل ويختفي عند النتيجة) */}
        {started && !submitted && (
          <div className="text-center space-y-2 border-b border-white/10 pb-4">
            <h1 className="text-2xl md:text-4xl font-black text-white">🏆 الاختبار النهائي الشامل</h1>
            <p className="text-slate-400 text-xs md:text-sm font-light">قم باختيار الإجابة الصحيحة لكل سؤال ثم اضغط على زر الاعتماد.</p>
          </div>
        )}

        {/* 2. عرض قائمة الأسئلة (تظهر فقط بعد الضغط على جاهز وقبل الإرسال) */}
        {started && !submitted && (
          <div className="space-y-6">
            {examQuestions.map((item, index) => (
              <div key={item.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
                <h3 className="text-white font-bold text-base md:text-lg">
                  <span className="text-indigo-400 ml-1">س{index + 1}:</span> {item.q}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {item.options.map((opt) => {
                    const isSelected = answers[item.id] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelect(item.id, opt)}
                        className={`px-4 py-3 rounded-xl border text-right text-sm transition font-medium ${isSelected ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg' : 'bg-slate-950/40 border-white/10 text-slate-300 hover:bg-white/5'}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            
            {/* زر إرسال الإجابات */}
            <div className="pt-4 flex justify-center">
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < examQuestions.length}
                className="px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-xl transition-all w-full sm:w-auto"
              >
                إرسال الإجابات وتدقيق النتيجة ✔️
              </button>
            </div>
          </div>
        )}

        {/* 3. كرت عرض النتيجة النهائية (يظهر فقط بعد الإرسال) */}
        {submitted && (
          <div className="text-center space-y-8 py-8 animate-in zoom-in duration-500">
            <div className={`p-8 rounded-2xl border max-w-md mx-auto shadow-2xl ${score >= 50 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-emerald-500/5' : 'bg-rose-500/10 border-rose-500/30 text-rose-300 shadow-rose-500/5'}`}>
              <span className="text-5xl block mb-4">{score >= 50 ? '🎉' : '⚠️'}</span>
              <h2 className="text-2xl md:text-3xl font-black mb-2">
                {score >= 50 ? 'أحسنت! نجحت بجدارة' : 'للأسف يبدو انك لم تذاكر جيدا'}
              </h2>
              <p className="text-slate-400 font-light text-sm">تم تقييم إجاباتك بناءً على معايير Microsoft Teams</p>
              <div className="text-4xl md:text-5xl font-mono font-black mt-6 tracking-wider bg-slate-950/40 py-4 rounded-xl border border-white/5">
                {score} <span className="text-sm text-slate-400 font-sans font-light">/ 100</span>
              </div>
            </div>

            {/* أزرار التحكم بعد النتيجة */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto pt-4">
              <Link href="/all_subjects" className="w-full px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 text-center transition active:scale-95">
                العودة للفهرس التعليمي 📚
              </Link>
              <button 
                onClick={() => { setAnswers({}); setSubmitted(false); setScore(null); setStarted(false); }} 
                className="w-full px-6 py-3.5 bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white font-bold rounded-xl text-center transition active:scale-95"
              >
                إعادة المحاولة من جديد 🔄
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}