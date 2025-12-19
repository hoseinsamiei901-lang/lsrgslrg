
import React from 'react';
import { motion } from 'framer-motion';

const School: React.FC = () => {
  const courses = [
    { title: 'مدیریت هوشمند کولر', duration: '۱۰ دقیقه', reward: '۳۰ سکه', image: 'https://picsum.photos/400/300?random=10' },
    { title: 'جادوی بازیافت آب', duration: '۱۵ دقیقه', reward: '۵۰ سکه', image: 'https://picsum.photos/400/300?random=11' },
    { title: 'فرهنگ مصرف در سفر', duration: '۸ دقیقه', reward: '۲۰ سکه', image: 'https://picsum.photos/400/300?random=12' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-indigo-600 rounded-[3rem] p-10 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4">مدرسه اگه‌سازی</h2>
          <p className="text-xl opacity-90 max-w-xl">یاد بگیر چطور اگه‌های شخصی خودت رو بسازی و دیگران رو به این چالش دعوت کنی.</p>
        </div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100"
          >
            <img src={course.image} className="w-full h-40 object-cover" alt="" />
            <div className="p-6">
              <h4 className="font-bold text-slate-800 mb-2">{course.title}</h4>
              <div className="flex justify-between items-center text-sm text-slate-500 mb-6">
                <span>⏱️ {course.duration}</span>
                <span className="text-emerald-600 font-bold">🎁 {course.reward}</span>
              </div>
              <button className="w-full py-3 bg-slate-50 text-slate-700 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all">
                شروع دوره
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 text-center space-y-4">
        <h3 className="text-xl font-bold text-slate-800">آماده‌ای برای آزمون نهایی؟</h3>
        <p className="text-slate-500">با گذراندن آزمون، نشان "اگه‌ساز برتر" را دریافت کنید و اولین اگه عمومی خود را ثبت کنید.</p>
        <button className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:scale-105 transition-transform">
          شرکت در آزمون
        </button>
      </div>
    </div>
  );
};

export default School;
