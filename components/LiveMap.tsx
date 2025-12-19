
import React from 'react';
import { motion } from 'framer-motion';

const LiveMap: React.FC = () => {
  // A simplified conceptual representation using a grid-like or abstract SVG
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">نقشه زنده ایرانِ اگه‌ها</h2>
          <p className="text-slate-500 text-sm">ردپای سبز اگه‌ها در سراسر کشور</p>
        </div>
        <div className="flex space-x-4 space-x-reverse text-xs font-bold">
          <div className="flex items-center"><div className="w-3 h-3 bg-blue-500 rounded-full ml-2" /> در حال اجرا</div>
          <div className="flex items-center"><div className="w-3 h-3 bg-emerald-500 rounded-full ml-2" /> محقق شده</div>
          <div className="flex items-center"><div className="w-3 h-3 bg-red-500 rounded-full ml-2" /> نیازمند اگه</div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm relative overflow-hidden flex items-center justify-center">
        {/* Simplified Map of Iran Placeholder */}
        <div className="w-full max-w-xl aspect-square relative opacity-10">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-slate-300">
             <path d="M50 5 L85 20 L90 50 L75 85 L50 95 L25 85 L10 50 L15 20 Z" />
           </svg>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
           <div className="grid grid-cols-5 gap-12">
             {[...Array(15)].map((_, i) => (
               <motion.div
                 key={i}
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 transition={{ delay: i * 0.1 }}
                 className={`w-4 h-4 rounded-full shadow-lg cursor-pointer ${
                   i % 3 === 0 ? 'bg-emerald-500 ring-4 ring-emerald-100' :
                   i % 3 === 1 ? 'bg-blue-500 ring-4 ring-blue-100' : 'bg-red-500 ring-4 ring-red-100 animate-pulse'
                 }`}
               />
             ))}
           </div>
        </div>

        <div className="absolute bottom-10 right-10 bg-slate-900 text-white p-6 rounded-3xl shadow-2xl max-w-xs">
          <div className="text-sm font-bold mb-2">گزارش لحظه‌ای:</div>
          <p className="text-xs opacity-80 leading-relaxed">
            در منطقه خراسان جنوبی، اگهِ "روشنایی مدرسه" توسط ۶۴۳ نفر حمایت شده و تنها ۷۴ اگه دیگر تا تکمیل فاصله دارد.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;
