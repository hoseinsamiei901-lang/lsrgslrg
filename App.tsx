
import React, { useState, useEffect } from 'react';
import { User, UserStatus } from './types';
import { Icons, COLORS } from './constants';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import Market from './components/Market';
import LiveMap from './components/LiveMap';
import School from './components/School';
import Calculator from './components/Calculator';
import RescueModal from './components/RescueModal';
import LandingPage from './components/LandingPage';
import Logo from './components/Logo';
import { motion, AnimatePresence } from 'framer-motion';

export interface ConsumptionData {
  electricity: number;
  water: number;
  gas: number;
}

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCalculated, setIsCalculated] = useState(false);
  const [consumption, setConsumption] = useState<ConsumptionData>({ electricity: 0, water: 0, gas: 0 });
  
  const [user, setUser] = useState<User>({
    id: '1',
    name: 'سهراب سپهری',
    status: UserStatus.IF_CAN,
    coins: 450,
    currentConsumption: 280,
    patternLimit: 250,
    activeIfs: ['دوش ۵ دقیقه‌ای', 'خاموشی چراغ‌های اضافی']
  });

  const [showRescue, setShowRescue] = useState(false);

  // استانداردهای مصرف (فرضی)
  const standards = { electricity: 300, water: 20, gas: 100 };

  const handleCalculate = (data: ConsumptionData) => {
    setConsumption(data);
    
    // تعیین وضعیت کاربر
    let status = UserStatus.IF_DONE;
    const elecRatio = data.electricity / standards.electricity;
    const waterRatio = data.water / standards.water;
    const gasRatio = data.gas / standards.gas;
    const maxRatio = Math.max(elecRatio, waterRatio, gasRatio);

    if (maxRatio > 1.5) status = UserStatus.IF_NOT; // بحرانی
    else if (maxRatio > 1.1) status = UserStatus.IF_NOT; // کویر (نیاز به بهبود)
    else if (maxRatio > 0.9) status = UserStatus.IF_CAN; // در مسیر
    else status = UserStatus.IF_DONE; // قهرمان

    setUser(prev => ({ ...prev, status }));
    setIsCalculated(true);
    
    if (maxRatio > 1.5) setShowRescue(true);
  };

  if (!isLoggedIn) {
    return <LandingPage onEnter={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard 
                  user={user} 
                  isCalculated={isCalculated} 
                  onCalculate={handleCalculate} 
                  consumption={consumption}
                  standards={standards}
                />;
      case 'projects': return <Projects />;
      case 'market': return <Market onBuy={(coins) => setUser(u => ({...u, coins: u.coins - coins}))} />;
      case 'map': return <LiveMap />;
      case 'school': return <School />;
      case 'calc': return <Calculator />;
      default: return <Dashboard user={user} isCalculated={false} onCalculate={handleCalculate} consumption={consumption} standards={standards} />;
    }
  };

  const navItems = [
    { id: 'dashboard', icon: Icons.Home, label: 'وضعیت من' },
    { id: 'projects', icon: Icons.Chart, label: 'گالری پروژه‌ها' },
    { id: 'market', icon: Icons.Shop, label: 'بازار اگه‌ها' },
    { id: 'map', icon: Icons.Map, label: 'نقشه ایران' },
    { id: 'school', icon: Icons.School, label: 'مدرسه اگه' }
  ];

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex flex-col md:flex-row font-vazir overflow-hidden" dir="rtl">
      {/* Sidebar Navigation */}
      <aside className="md:w-72 bg-white border-l border-slate-100 p-8 flex flex-col justify-between sticky top-0 h-screen z-40">
        <div>
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 flex flex-col items-center text-center"
          >
            <Logo width={120} className="mb-4" />
            <h1 className="text-2xl font-black text-[#5E35B1] tracking-tight">اگه بشه</h1>
            <p className="text-[10px] text-[#FFA000] font-black uppercase mt-1 tracking-widest italic">با اگه میشه که بشه</p>
          </motion.div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center space-x-3 space-x-reverse p-4 rounded-2xl transition-all duration-300 relative group ${
                  activeTab === item.id 
                    ? 'text-[#5E35B1] font-bold bg-purple-50' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className={`p-2 rounded-xl transition-colors ${activeTab === item.id ? 'bg-[#5E35B1] text-white shadow-lg shadow-purple-200' : 'bg-slate-50 text-slate-400'}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-sm">{item.label}</span>
              </motion.button>
            ))}
          </nav>
        </div>

        <motion.div 
          className="bg-gradient-to-br from-[#5E35B1] to-[#4527A0] rounded-[2rem] p-6 text-white shadow-xl shadow-purple-100"
        >
            <div className="text-[10px] uppercase font-black opacity-70 mb-1">موجودی اگه‌کوین</div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black tracking-tighter">{user.coins}</span>
              <Icons.Coin className="w-6 h-6 text-[#FFA000]" />
            </div>
        </motion.div>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 md:p-12 relative h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (isCalculated ? '-res' : '-form')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="max-w-7xl mx-auto h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <RescueModal isOpen={showRescue} onClose={() => setShowRescue(false)} />
    </div>
  );
};

export default App;
