
import React, { useState } from 'react';
import { User, UserStatus } from './types';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import Market from './components/Market';
import LiveMap from './components/LiveMap';
import School from './components/School';
import Calculator from './components/Calculator';
import RescueModal from './components/RescueModal';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import { AnimatePresence, motion } from 'framer-motion';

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
  const [showRescue, setShowRescue] = useState(false);
  
  const [user, setUser] = useState<User>({
    id: '1',
    name: 'سهراب سپهری',
    status: UserStatus.IF_CAN,
    coins: 450,
    currentConsumption: 280,
    patternLimit: 250,
    activeIfs: ['دوش ۵ دقیقه‌ای', 'خاموشی چراغ‌های اضافی']
  });

  const standards = { electricity: 300, water: 20, gas: 100 };

  const handleCalculate = (data: ConsumptionData) => {
    setConsumption(data);
    let status = UserStatus.IF_DONE;
    const maxRatio = Math.max(
      data.electricity / standards.electricity,
      data.water / standards.water,
      data.gas / standards.gas
    );

    if (maxRatio > 1.5) status = UserStatus.IF_NOT;
    else if (maxRatio > 1.1) status = UserStatus.IF_NOT;
    else if (maxRatio > 0.9) status = UserStatus.IF_CAN;
    else status = UserStatus.IF_DONE;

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
      default: return <Dashboard user={user} isCalculated={false} onCalculate={handleCalculate} consumption={consumption} standards={standards} />;
    }
  };

  return (
    <>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab} userCoins={user.coins}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + isCalculated}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </Layout>
      <RescueModal isOpen={showRescue} onClose={() => setShowRescue(false)} />
    </>
  );
};

export default App;
