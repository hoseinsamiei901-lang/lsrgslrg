
import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';
import { Icons } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userCoins: number;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, userCoins }) => {
  const navItems = [
    { id: 'dashboard', icon: Icons.Home, label: 'پیشخوان' },
    { id: 'projects', icon: Icons.Chart, label: 'پروژه‌ها' },
    { id: 'market', icon: Icons.Shop, label: 'بازار اگه' },
    { id: 'map', icon: Icons.Map, label: 'نقشه ایران' },
    { id: 'school', icon: Icons.School, label: 'آکادمی' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col md:flex-row overflow-hidden font-vazir" dir="rtl">
      {/* Dynamic Sidebar */}
      <aside className="md:w-24 lg:w-72 bg-[#0d0d0f] border-l border-white/5 flex flex-col justify-between py-10 z-50">
        <div>
          <div className="px-6 mb-16 flex flex-col items-center lg:items-start">
            <Logo width={60} className="mb-4" />
            <div className="hidden lg:block">
               <h1 className="text-xl font-black text-white">اگه بشه</h1>
               <p className="text-[9px] text-amber-400 font-black tracking-widest uppercase">Sustainable Future</p>
            </div>
          </div>

          <nav className="px-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-3xl transition-all relative group ${
                  activeTab === item.id ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/20' : 'text-white/40 hover:text-white/70'
                }`}
              >
                <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'scale-110' : 'opacity-50'}`} />
                <span className="hidden lg:block font-bold text-sm">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div layoutId="nav-pill" className="absolute inset-0 bg-purple-600 rounded-3xl -z-10" />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="px-4">
          <div className="bg-gradient-to-br from-amber-400/10 to-orange-500/10 border border-amber-400/20 p-6 rounded-[2.5rem] flex flex-col items-center lg:items-start overflow-hidden relative">
            <div className="text-[10px] font-black text-amber-400 uppercase mb-2 opacity-60">اگه‌کوین</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black">{userCoins}</span>
              <Icons.Coin className="w-5 h-5 text-amber-400" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-amber-400/10 blur-2xl rounded-full" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="h-24 border-b border-white/5 flex items-center justify-between px-12 bg-[#0a0a0c]/50 backdrop-blur-xl z-40">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-purple-500/20">
                س
              </div>
              <div>
                <div className="text-sm font-black">سلام سهراب عزیز</div>
                <div className="text-[10px] text-white/40 font-bold">سطح کنونی: حامی طبیعت</div>
              </div>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-end">
                 <div className="text-[10px] font-black text-emerald-400 uppercase">تاثیر ماهانه</div>
                 <div className="text-sm font-bold">۳۴۰ لیتر آب ذخیره شده</div>
              </div>
              <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all relative">
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                🔔
              </button>
           </div>
        </header>

        {/* Scrollable Body */}
        <section className="flex-1 overflow-y-auto p-12 custom-scrollbar">
           {children}
        </section>
        
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] -z-10 rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-600/5 blur-[120px] -z-10 rounded-full" />
      </main>
    </div>
  );
};

export default Layout;
