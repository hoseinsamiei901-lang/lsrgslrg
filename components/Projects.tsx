
import React from 'react';
import { motion, Variants } from 'framer-motion';

const projects = [
  {
    id: '1',
    title: 'روشنایی مدرسه عشایری',
    condition: 'اگه بشه ۱۰۰۰ خانواده در تهران ۱۰٪ کمتر برق مصرف کنند...',
    location: 'استان کرمان',
    participants: 643,
    targetParticipants: 1000,
    progress: 74,
    reward: '۱.۵ متر لوله‌کشی آب شرب برای روستای شند معصومه به ازای هر نفر',
    image: 'https://picsum.photos/600/400?random=1'
  },
  {
    id: '2',
    title: 'آب‌رسانی به روستای تشنه',
    condition: 'اگه بشه ۵۰۰ خانواده مصرف آب‌شان را نصف کنند...',
    location: 'خراسان جنوبی',
    participants: 412,
    targetParticipants: 500,
    progress: 82,
    reward: 'احداث یک مخزن ذخیره آب ۱۰ هزار لیتری',
    image: 'https://picsum.photos/600/400?random=2'
  },
  {
    id: '3',
    title: 'نیروگاه خورشیدی کوچک',
    condition: 'اگه بشه ۲۰۰۰ کاربر در هفته جاری مصرف انرژی خود را مدیریت کنند...',
    location: 'سیستان و بلوچستان',
    participants: 1250,
    targetParticipants: 2000,
    progress: 62.5,
    reward: 'تامین برق ۳ خانه محروم برای یک سال',
    image: 'https://picsum.photos/600/400?random=3'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Fix: Explicitly typed cardVariants as Variants to resolve transition type inference errors (line 80 error)
const cardVariants: Variants = {
  hidden: { y: 50, opacity: 0, rotateX: -10 },
  visible: { 
    y: 0, 
    opacity: 1, 
    rotateX: 0, 
    transition: { type: "spring", bounce: 0.3 } 
  }
};

const Projects: React.FC = () => {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-800 mb-2">گالری پروژه‌ها</h2>
          <p className="text-slate-500 font-medium">پروژه‌هایی که با همدلی و مدیریت مصرف محقق میشن</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
          <button className="px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold">همه</button>
          <button className="px-6 py-2 text-slate-500 text-sm font-bold hover:bg-slate-50 rounded-xl transition-colors">محیط زیست</button>
          <button className="px-6 py-2 text-slate-500 text-sm font-bold hover:bg-slate-50 rounded-xl transition-colors">اجتماعی</button>
        </div>
      </header>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -12 }}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col group h-full"
          >
            <div className="h-60 relative overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.8 }}
                src={project.image} 
                alt="" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 right-6 text-white">
                <div className="text-xs font-black uppercase tracking-widest opacity-80 mb-1">{project.location}</div>
                <div className="text-2xl font-black">{project.title}</div>
              </div>
              <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/30">
                <span className="text-white text-xs font-bold">باقی‌مانده: {project.targetParticipants - project.participants}</span>
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
              <p className="text-slate-600 font-bold leading-relaxed text-lg italic">
                "{project.condition}"
              </p>

              <div className="space-y-3">
                <div className="flex justify-between text-sm items-end">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">پیشرفت واقعی</span>
                  <span className="font-black text-emerald-600 text-lg">{project.progress}%</span>
                </div>
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden shadow-inner p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full relative"
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                  </motion.div>
                </div>
                <div className="flex justify-between text-[11px] font-bold text-slate-400 px-1">
                  <span>{project.participants} همراه</span>
                  <span>{project.targetParticipants} هدف</span>
                </div>
              </div>

              <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 relative group-hover:bg-blue-50 transition-colors">
                <div className="flex items-center space-x-2 space-x-reverse mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping ml-1" />
                  <span className="text-xs font-black text-blue-600 uppercase tracking-wide">پاداش جمعی پس از تحقق:</span>
                </div>
                <p className="text-sm text-blue-900 font-bold leading-snug">{project.reward}</p>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-emerald-600 transition-colors shadow-lg shadow-slate-200"
              >
                من هم می‌پیوندم
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
