
import React, { useState } from 'react';
import { User, UserStatus } from '../types';
import { motion } from 'framer-motion';
import { ConsumptionData } from '../App';

interface DashboardProps {
  user: User;
  isCalculated: boolean;
  onCalculate: (data: ConsumptionData) => void;
  consumption: ConsumptionData;
  standards: ConsumptionData;
}

const Dashboard: React.FC<DashboardProps> = ({ user, isCalculated, onCalculate, consumption, standards }) => {
  const [formData, setFormData] = useState<ConsumptionData>({ electricity: 0, water: 0, gas: 0 });

  const getStatusDetails = () => {
    if (user.status === UserStatus.IF_DONE) return { title: "قهرمان سبز", icon: "🌱", color: "from-emerald-500 to-teal-600", msg: "الگوی مصرف تو عالیه!" };
    if (user.status === UserStatus.IF_CAN) return { title: "در مسیر تغییر", icon: "🛤️", color: "from-amber-400 to-orange-500", msg: "کمی تلاش بیشتر برای رسیدن به قله." };
    return { title: "وضعیت هشدار", icon: "🚨", color: "from-rose-500 to-red-700", msg: "مصرف بیش از حد استاندارد." };
  };

  const status = getStatusDetails();

  if (!isCalculated) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl bg-white/5 border border-white/10 p-12 rounded-[4rem] backdrop-blur-2xl"
        >
          <div className="text-center mb-12">
            <div className="text-6xl mb-6">📊</div>
            <h2 className="text-4xl font-black mb-4">ورود داده‌های مصرف</h2>
            <p className="text-white/40">اعداد قبض این ماه را وارد کنید تا جادوی «اگه» شروع شود.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { id: 'electricity', label: 'برق (kWh)', icon: '⚡', color: 'focus:border-amber-400' },
              { id: 'water', label: 'آب (م.م)', icon: '💧', color: 'focus:border-blue-400' },
              { id: 'gas', label: 'گاز (م.م)', icon: '🔥', color: 'focus:border-rose-400' }
            ].map((field) => (
              <div key={field.id} className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest block mr-2">{field.label}</label>
                <div className="relative">
                  <input 
                    type="number" 
                    onChange={e => setFormData({...formData, [field.id]: Number(e.target.value)})}
                    className={`w-full bg-white/5 border border-white/10 p-5 rounded-3xl outline-none transition-all text-center font-bold text-xl ${field.color}`}
                    placeholder="0"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20">{field.icon}</span>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onCalculate(formData)}
            className="w-full py-6 bg-purple-600 rounded-[2.5rem] text-2xl font-black shadow-2xl shadow-purple-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            تحلیل وضعیت من
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Hero Bento Card */}
      <div className={`lg:col-span-8 bg-gradient-to-br ${status.color} rounded-[4rem] p-12 shadow-2xl relative overflow-hidden group`}>
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase mb-6 backdrop-blur-md">گزارش ماهانه</div>
            <h2 className="text-6xl font-black mb-4">{status.title}</h2>
            <p className="text-2xl font-medium opacity-80 max-w-lg leading-relaxed">{status.msg}</p>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20">
              <div className="text-[10px] font-black opacity-60 uppercase mb-1">اگه‌کوین تخمینی</div>
              <div className="text-3xl font-black">+۸۵۰</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20">
              <div className="text-[10px] font-black opacity-60 uppercase mb-1">تاثیر اجتماعی</div>
              <div className="text-3xl font-black">بالا</div>
            </div>
          </div>
        </div>
        <div className="absolute -top-10 -left-10 text-[20rem] opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
          {status.icon}
        </div>
      </div>

      {/* Quick Action Bento */}
      <div className="lg:col-span-4 bg-[#16161a] border border-white/5 rounded-[4rem] p-12 flex flex-col justify-center items-center text-center">
         <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-4xl mb-6 shadow-inner animate-pulse">
           🪙
         </div>
         <h3 className="text-2xl font-black mb-4">تبدیل پاداش</h3>
         <p className="text-white/40 mb-8">سکه‌های این ماه آماده انتقال به پروژه‌های آبادانی هستند.</p>
         <button className="w-full py-4 bg-white text-black rounded-3xl font-black hover:bg-amber-400 transition-colors">انتقال به صندوق</button>
      </div>

      {/* Stats Bento Grid */}
      <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
         {[
           { label: "آب", value: consumption.water, std: standards.water, icon: "💧", color: "bg-blue-500" },
           { label: "برق", value: consumption.electricity, std: standards.electricity, icon: "⚡", color: "bg-amber-500" },
           { label: "گاز", value: consumption.gas, std: standards.gas, icon: "🔥", color: "bg-rose-500" }
         ].map((item, idx) => (
           <div key={idx} className="bg-[#16161a] border border-white/5 rounded-[3.5rem] p-10 group hover:border-white/20 transition-all">
              <div className="flex justify-between items-start mb-8">
                <div className="text-4xl">{item.icon}</div>
                <div className="text-right">
                  <div className="text-[10px] font-black text-white/30 uppercase">{item.label}</div>
                  <div className="text-2xl font-black">{item.value} <span className="text-xs opacity-40">واحد</span></div>
                </div>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (item.value/item.std)*100)}%` }}
                  className={`h-full ${item.color} shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
                />
              </div>
              <div className="flex justify-between text-[10px] font-black text-white/20">
                <span>استاندارد: {item.std}</span>
                <span>مصرف شما: {item.value}</span>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};

export default Dashboard;
