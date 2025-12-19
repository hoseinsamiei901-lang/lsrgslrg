
import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import Logo from './Logo';

interface LandingPageProps {
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const stats = [
    { label: "لیتر آب ذخیره شده", value: "۱.۲M+", icon: "💧" },
    { label: "کیلووات برق صرفه‌جویی", value: "۴۵۰K", icon: "⚡" },
    { label: "روستای تحت پوشش", value: "۱۲۴", icon: "🏡" },
    { label: "کاربران فعال", value: "۱۵K+", icon: "👥" },
  ];

  const steps = [
    { title: "ثبت قبض", desc: "اطلاعات مصرف ماهانه خود را وارد کنید", icon: "📄" },
    { title: "کسب اگه", desc: "در صورت مصرف بهینه، سکه دریافت کنید", icon: "🪙" },
    { title: "انتخاب پروژه", desc: "سکه‌های خود را خرج آبادانی روستاها کنید", icon: "🏗️" },
    { title: "مشاهده تاثیر", desc: "گزارش پیشرفت پروژه را زنده ببینید", icon: "🌟" },
  ];

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] font-vazir text-white selection:bg-purple-500/30 overflow-x-hidden" dir="rtl">
      
      {/* Dynamic Navbar */}
      <nav className="fixed top-0 w-full z-[100] px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] px-8 py-3 shadow-2xl">
          <div className="flex items-center gap-4 group cursor-pointer">
            <Logo width={45} showSlogan={false} />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">اگه بشه</span>
              <span className="text-[9px] font-bold text-amber-400 uppercase tracking-widest">The Power of If</span>
            </div>
          </div>
          
          <div className="hidden md:flex gap-10 text-sm font-bold opacity-70">
            <a href="#vision" className="hover:opacity-100 hover:text-purple-400 transition-all">رسالت</a>
            <a href="#impact" className="hover:opacity-100 hover:text-purple-400 transition-all">تاثیرات</a>
            <a href="#journey" className="hover:opacity-100 hover:text-purple-400 transition-all">نقشه راه</a>
          </div>

          <button 
            onClick={onEnter}
            className="relative group overflow-hidden bg-white text-black px-8 py-2.5 rounded-full font-black text-sm transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">ورود به دنیای اگه</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </nav>

      {/* Hero Section: Cinematic & Deep */}
      <section className="relative h-[110vh] flex items-center justify-center overflow-hidden">
        {/* Fullscreen Video with Parallax & Color Correction */}
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="input_file_0.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/80 via-transparent to-[#0a0a0c]" />
          <div className="absolute inset-0 bg-[#0a0a0c]/30 backdrop-grayscale-[0.2]" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 container mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Logo width={280} showSlogan={true} className="mb-12 drop-shadow-[0_0_50px_rgba(168,85,247,0.4)]" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
              یک انتخاب کوچک، <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-amber-400 to-emerald-400">یک تغییر بزرگ</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-16 font-light">
              پلتفرمی که هوشمندی مصرف شما را به آبادانی ایران پیوند می‌دهد. <br className="hidden md:block"/>
              هر وات انرژی ذخیره شده، چراغی در خانه‌ای دوردست است.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <button 
                onClick={onEnter}
                className="group relative px-12 py-6 bg-purple-600 rounded-[2.5rem] text-2xl font-black transition-all hover:shadow-[0_0_40px_rgba(147,51,234,0.5)] hover:scale-105"
              >
                من هم هستم
              </button>
              <a href="#vision" className="text-white/40 hover:text-white transition-colors font-bold flex items-center gap-2">
                <span>داستان ما را بشنوید</span>
                <span className="text-2xl">←</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
          <div className="w-1 h-12 bg-gradient-to-b from-white to-transparent rounded-full" />
        </div>
      </section>

      {/* Live Impact Stats Section */}
      <section id="impact" className="py-24 bg-[#0a0a0c] relative z-10 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" variants={sectionVariants}
                className="text-center p-8 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-sm font-bold text-white/40 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Journey Section */}
      <section id="journey" className="py-32 bg-[#0e0e11] overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black mb-6">مسیر «اگه بشه» چطور کار می‌کند؟</h2>
            <p className="text-xl text-white/40 max-w-2xl mx-auto">چهار مرحله ساده که قهرمانان دنیای ما طی می‌کنند</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent -translate-y-1/2" />
            
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="relative z-10 p-10 rounded-[3rem] bg-[#16161a] border border-white/5 group hover:border-purple-500/40 transition-all text-center"
              >
                <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center text-4xl mb-8 mx-auto group-hover:bg-purple-500 group-hover:text-white transition-all">
                  {step.icon}
                </div>
                <h4 className="text-2xl font-black mb-4">{step.title}</h4>
                <p className="text-white/40 font-medium leading-relaxed">{step.desc}</p>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-xs font-black opacity-20">0{i+1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Visuals - High Quality Grid */}
      <section id="vision" className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 h-[600px] rounded-[4rem] overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-12 flex flex-col justify-end">
                <span className="text-amber-400 font-black uppercase text-sm tracking-widest mb-4">آینده‌ای پایدار</span>
                <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">پروژه‌هایی که شما معمارشان هستید</h3>
                <p className="text-xl text-white/60 max-w-xl">ما فقط اعداد را ثبت نمی‌کنیم؛ ما لبخند کودکانی را ثبت می‌کنیم که به لطف مدیریت مصرف شما، حالا در مدارسی روشن درس می‌خوانند.</p>
              </div>
            </div>
            
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex-1 rounded-[4rem] bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-white/10 p-12 flex flex-col justify-center">
                <div className="text-6xl mb-8">🌱</div>
                <h4 className="text-3xl font-black mb-4">۳۲۰۰ هکتار جنگل‌کاری</h4>
                <p className="text-white/50 leading-relaxed font-medium">نتیجه تجمیع صرفه‌جویی‌های کوچک شما در دو سال گذشته. این یعنی نفس تازه برای زمین.</p>
              </div>
              <div className="flex-1 rounded-[4rem] bg-[#16161a] border border-white/10 p-12 overflow-hidden relative group">
                <img src="https://images.unsplash.com/photo-1509391366360-fe5bb5843e0c?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="relative z-10 h-full flex flex-col justify-center">
                  <h4 className="text-3xl font-black mb-4">عدالت در انرژی</h4>
                  <p className="text-white/50 leading-relaxed font-medium">هر وات ذخیره شده، مستقیماً به شبکه‌های هوشمند روستایی تزریق می‌شود.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Stories */}
      <section className="py-32 bg-[#0a0a0c] border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
             <div className="max-w-2xl">
               <h3 className="text-4xl md:text-6xl font-black mb-6 italic">«اگه بشه، ما قوی‌تریم»</h3>
               <p className="text-xl text-white/40">بشنوید از کسانی که این مسیر را با ما آغاز کرده‌اند.</p>
             </div>
             <button onClick={onEnter} className="px-10 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all">مشاهده همه داستان‌ها</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "سارا از یزد", text: "اولش فکر نمی‌کردم خاموش کردن یه لامپ اینقدر تاثیر داشته باشه، اما حالا می‌دونم با سکه‌هام یه تصفیه‌خانه آب تو سیستان راه‌اندازی شده.", icon: "👵" },
              { name: "امیر از تهران", text: "ماشین حساب اگه بشه بهم نشون داد که اگه ۵ دقیقه کمتر دوش بگیرم، آب مصرفی یه خانواده عشایر رو تامین می‌کنم. واقعاً انگیزه گرفتم.", icon: "👨‍💻" },
              { name: "مریم از تبریز", text: "پسرم هر روز چک می‌کنه که چقدر اگه‌کوین جمع کردیم تا برای مدرسه‌شون پنل خورشیدی بخره. این فرهنگ‌سازیه.", icon: "👩‍🏫" }
            ].map((story, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="p-12 rounded-[4rem] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5"
              >
                <div className="text-5xl mb-8">{story.icon}</div>
                <p className="text-lg text-white/70 italic leading-relaxed mb-8">"{story.text}"</p>
                <div className="font-black text-amber-400">{story.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-600/10 blur-[150px] rounded-full" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial="hidden" whileInView="visible" variants={sectionVariants}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tight">منتظر چی هستی؟</h2>
            <p className="text-2xl text-white/40 mb-16 leading-relaxed">همین امروز اولین قدم رو برای ایرانی آبادتر بردار. <br/>پاداش تو، لبخند هم‌وطنانت است.</p>
            <button 
              onClick={onEnter}
              className="px-20 py-10 bg-white text-black text-4xl font-black rounded-[3rem] shadow-[0_0_80px_rgba(255,255,255,0.2)] hover:scale-110 active:scale-95 transition-all"
            >
              شروع کن!
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-[#050507]">
        <div className="container mx-auto px-6 text-center">
          <Logo width={100} showSlogan={true} className="mb-12 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all" />
          <div className="flex flex-wrap justify-center gap-12 mb-16 text-sm font-black text-white/30 uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-white transition-colors">قوانین</a>
            <a href="#" className="hover:text-white transition-colors">شفافیت مالی</a>
            <a href="#" className="hover:text-white transition-colors">پشتیبانی ۲۴/۷</a>
            <a href="#" className="hover:text-white transition-colors">فرصت‌های همکاری</a>
          </div>
          <p className="text-[10px] text-white/10 font-bold uppercase tracking-[0.5em]">
            MADE WITH PASSION FOR A BETTER IRAN • 2024
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
