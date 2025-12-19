
import React, { useState } from 'react';
import { User, UserStatus } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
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
    // منطق تشخیص بحران شدید
    const isCrisis = (consumption.electricity / standards.electricity) > 1.5;

    if (user.status === UserStatus.IF_DONE) {
      return {
        title: "قهرمان انرژی!",
        msg: "تو اثبات کردی که اگه بخوایم، دنیامون سبز می‌شه.",
        color: "from-emerald-500 to-teal-600",
        icon: "🌳",
        symbol: "درخت نورانی",
        desc: "هر اگه‌کوین تو، یک برگ تازه به درخت زندگی اضافه کرد."
      };
    } else if (user.status === UserStatus.IF_CAN) {
      return {
        title: "نزدیکی به قهرمانی!",
        msg: "فقط یک قدم مونده تا پل نورانی تکمیل بشه.",
        color: "from-amber-400 to-orange-500",
        icon: "🌉",
        symbol: "پل نورانی",
        desc: "با چند آموزش ساده، از مرز قهرمانی عبور کن."
      };
    } else if (isCrisis) {
      return {
        title: "وضعیت قرمز بحرانی!",
        msg: "مصرف تو به حد هشدار رسیده. بیا از مسیر نجات استفاده کنیم.",
        color: "from-red-600 to-rose-700",
        icon: "🚨",
        symbol: "پرچم خطر",
        desc: "قطع آخرین راهه... بیا مسیرهای آموزش رو امتحان کنیم."
      };
    } else {
      return {
        title: "کویر هدررفت!",
        msg: "هر وات اضافه، این کویر رو تشنه‌تر می‌کنه.",
        color: "from-orange-700 to-amber-900",
        icon: "🏜️",
        symbol: "دانه در کویر",
        desc: "این دانه می‌تونه یه درخت بشه، اگه بهش آب بدی..."
      };
    }
  };

  const status = getStatusDetails();

  // محاسبات پاداش/هدررفت
  const elecDiff = standards.electricity - consumption.electricity;
  const waterDiff = standards.water - consumption.water;
  const gasDiff = standards.gas - consumption.gas;
  
  const coins = Math.max(0, (elecDiff * 10) + (waterDiff * 4) + (gasDiff * 50));

  if (!isCalculated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100 max-w-2xl w-full"
        >
          <div className="text-center mb-10">
             <div className="text-5xl mb-4">📊</div>
             <h2 className="text-3xl font-black text-slate-800">ورود اطلاعات مصرف</h2>
             <p className="text-slate-500 font-bold mt-2">مقادیر قبض این ماه را وارد کن تا وضعیتت رو ببینی</p>
          </div>
          
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mr-2">برق (kWh)</label>
                <input 
                  type="number" 
                  value={formData.electricity || ''} 
                  onChange={e => setFormData({...formData, electricity: Number(e.target.value)})}
                  placeholder="مثلا ۳۲۰"
                  className="w-full p-5 bg-slate-50 rounded-3xl border-2 border-transparent focus:border-[#5E35B1] focus:bg-white outline-none transition-all font-bold text-lg text-center"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mr-2">آب (مترمکعب)</label>
                <input 
                  type="number" 
                  value={formData.water || ''} 
                  onChange={e => setFormData({...formData, water: Number(e.target.value)})}
                  placeholder="مثلا ۱۵"
                  className="w-full p-5 bg-slate-50 rounded-3xl border-2 border-transparent focus:border-[#00A86B] focus:bg-white outline-none transition-all font-bold text-lg text-center"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mr-2">گاز (مترمکعب)</label>
                <input 
                  type="number" 
                  value={formData.gas || ''} 
                  onChange={e => setFormData({...formData, gas: Number(e.target.value)})}
                  placeholder="مثلا ۹۰"
                  className="w-full p-5 bg-slate-50 rounded-3xl border-2 border-transparent focus:border-[#FFA000] focus:bg-white outline-none transition-all font-bold text-lg text-center"
                />
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCalculate(formData)}
              className="w-full py-6 bg-[#5E35B1] text-white rounded-[2.5rem] text-2xl font-black shadow-xl shadow-purple-100 hover:bg-[#4527A0] transition-all mt-6"
            >
              محاسبه وضعیت من
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="space-y-10"
    >
      {/* Header Stat Area */}
      <div className={`bg-gradient-to-br ${status.color} p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 p-12 opacity-10">
           <span className="text-[18rem] leading-none select-none">{status.icon}</span>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
           {/* Visual Animation Placeholder */}
           <motion.div 
             animate={{ y: [0, -20, 0] }}
             transition={{ duration: 4, repeat: Infinity }}
             className="w-64 h-64 bg-white/20 backdrop-blur-3xl rounded-full flex items-center justify-center text-8xl shadow-inner border border-white/30"
           >
              {status.icon}
           </motion.div>

           <div className="flex-1 text-center md:text-right">
              <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-xs font-black mb-4 backdrop-blur-md">
                نماد ماهانه: {status.symbol}
              </div>
              <h2 className="text-5xl font-black mb-4">{status.title}</h2>
              <p className="text-2xl font-medium opacity-90 leading-relaxed max-w-2xl">{status.msg}</p>
              
              {user.status === UserStatus.IF_DONE && (
                <div className="mt-8 flex items-center gap-4 bg-emerald-400/30 p-6 rounded-3xl border border-white/20">
                   <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl">💰</div>
                   <div className="text-right">
                      <div className="text-sm font-black">پاداش این ماه:</div>
                      <div className="text-3xl font-black">{coins} اگه‌کوین</div>
                   </div>
                </div>
              )}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Detailed Stats */}
        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 shadow-xl border border-slate-50">
           <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
             📊 تاثیر واقعی مصرف تو
           </h3>
           
           <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-3xl">💧</div>
                <div className="flex-1">
                  <div className="flex justify-between font-bold mb-2">
                    <span className="text-slate-500">آب مصرفی</span>
                    <span className={waterDiff >= 0 ? "text-emerald-600" : "text-red-500"}>{consumption.water} / {standards.water} م.م</span>
                  </div>
                  <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (consumption.water/standards.water)*100)}%` }}
                      className={`h-full ${consumption.water > standards.water ? 'bg-red-500' : 'bg-blue-500'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-3xl">⚡</div>
                <div className="flex-1">
                  <div className="flex justify-between font-bold mb-2">
                    <span className="text-slate-500">برق مصرفی</span>
                    <span className={elecDiff >= 0 ? "text-emerald-600" : "text-red-500"}>{consumption.electricity} / {standards.electricity} kWh</span>
                  </div>
                  <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (consumption.electricity/standards.electricity)*100)}%` }}
                      className={`h-full ${consumption.electricity > standards.electricity ? 'bg-red-500' : 'bg-[#FFA000]'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="font-black text-slate-800 mb-4">اثر انسانی:</h4>
                <p className="text-slate-600 font-bold leading-relaxed text-lg">
                  {user.status === UserStatus.IF_DONE 
                    ? `صرفه‌جویی تو معادل ${Math.floor(elecDiff * 2)} ساعت مطالعه دانش‌آموزان در مناطق محروم است.`
                    : `اگه مصرفت رو ۱۰٪ کم کنی، آب آشامیدنی ۳ خانواده رو برای یک ماه تأمین می‌کنی.`}
                </p>
              </div>
           </div>
        </div>

        {/* Motivational Side Card */}
        <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#5E35B1]/30 to-transparent" />
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-6">پیام امروز «اگه»:</h3>
            <p className="text-xl font-medium leading-relaxed italic opacity-80">
              {status.desc}
            </p>
          </div>
          
          <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={() => onCalculate({electricity: 0, water: 0, gas: 0})}
             className="relative z-10 w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/20 font-bold mt-10 transition-colors"
          >
            تغییر اعداد مصرف
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
