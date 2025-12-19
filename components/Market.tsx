
import React from 'react';
import { AgeIdea } from '../types';
import { motion } from 'framer-motion';

const ideas: AgeIdea[] = [
  { id: '1', title: 'خاموشی مودم شبانه', cost: 10, reward: 50, category: 'electricity' },
  { id: '2', title: 'آبیاری گلدان با آب برنج', cost: 15, reward: 80, category: 'water' },
  { id: '3', title: 'پوشیدن لباس گرم بجای بخاری', cost: 20, reward: 120, category: 'gas' },
  { id: '4', title: 'کاهش زمان دوش به ۵ دقیقه', cost: 25, reward: 150, category: 'water' },
];

const Market: React.FC<{ onBuy: (coins: number) => void }> = ({ onBuy }) => {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">بازار اگه‌ها</h2>
          <p className="text-slate-500 mt-1 text-sm">ایده‌های کوچک، نتایج بزرگ</p>
        </div>
        <div className="flex space-x-2 space-x-reverse">
          <button className="px-4 py-2 bg-white rounded-xl text-xs font-bold shadow-sm border border-slate-100 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">اگه‌های من</button>
          <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-100">فروش ایده جدید</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {ideas.map((idea) => (
          <motion.div
            key={idea.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center ${
                idea.category === 'water' ? 'bg-blue-100 text-blue-600' : 
                idea.category === 'electricity' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'
              }`}>
                {idea.category === 'water' ? '💧' : idea.category === 'electricity' ? '⚡' : '🔥'}
              </div>
              <h4 className="font-bold text-slate-800 mb-2">{idea.title}</h4>
              <p className="text-xs text-slate-400">تحقق این اگه {idea.reward} سکه پاداش دارد.</p>
            </div>
            
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center text-sm font-bold text-slate-500">
                {idea.cost} <span className="text-[10px] mr-1">سکه سرمایه</span>
              </div>
              <button 
                onClick={() => onBuy(idea.cost)}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-emerald-600"
              >
                خرید اگه
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Market;
