
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RescueModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
      />
      <motion.div 
        initial={{ y: 100, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        className="relative bg-white w-full max-w-2xl rounded-[4rem] p-12 shadow-2xl overflow-hidden border-4 border-red-50"
      >
        <div className="text-center mb-10">
           <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-6 animate-pulse">
             🚨
           </div>
           <h2 className="text-4xl font-black text-slate-800 mb-4">مسیرهای نجات انرژی</h2>
           <p className="text-xl text-slate-500 font-bold leading-relaxed">
             مصرف شما به مرز بحرانی رسیده. اما قطع آخرین راهه. <br/>بیا مسیرهای قهرمانی رو امتحان کنیم:
           </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <motion.button 
            whileHover={{ x: -10, backgroundColor: '#f5f3ff' }}
            className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 transition-all text-right flex items-center gap-6 group"
          >
            <div className="w-16 h-16 bg-[#5E35B1] rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">🎓</div>
            <div>
              <div className="font-black text-slate-800 text-lg">مسیر آموزش رایگان</div>
              <div className="text-sm text-slate-500 font-bold italic">۳ ویدیو کوتاه برای نصف کردن قبض ماه بعد</div>
            </div>
          </motion.button>

          <motion.button 
            whileHover={{ x: -10, backgroundColor: '#f0fdf4' }}
            className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 transition-all text-right flex items-center gap-6 group"
          >
            <div className="w-16 h-16 bg-[#00A86B] rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">🔧</div>
            <div>
              <div className="font-black text-slate-800 text-lg">مسیر کمک فوری هوشمند</div>
              <div className="text-sm text-slate-500 font-bold italic">تشخیص رایگان نقاط هدررفت انرژی در خانه شما</div>
            </div>
          </motion.button>

          <motion.button 
            whileHover={{ x: -10, backgroundColor: '#fff7ed' }}
            className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 transition-all text-right flex items-center gap-6 group"
          >
            <div className="w-16 h-16 bg-[#FFA000] rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg">🤝</div>
            <div>
              <div className="font-black text-slate-800 text-lg">مسیر جبران اجتماعی</div>
              <div className="text-sm text-slate-500 font-bold italic">تبدیل جریمه احتمالی به یک پروژه آبادانی کوچک</div>
            </div>
          </motion.button>
        </div>

        <div className="mt-12 text-center">
            <p className="text-sm text-slate-400 font-black uppercase tracking-widest mb-6 italic">همه فکر می‌کنن راه فقط دو تاست: یا پرمصرف باشی، یا قطع شی. ما راه سومی رو کشف کردیم.</p>
            <button 
              onClick={onClose}
              className="px-12 py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition-all"
            >
              قول می‌دم بهبود بدم
            </button>
        </div>
      </motion.div>
    </div>
  );
};

export default RescueModal;
