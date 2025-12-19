
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { calculateImpact } from '../geminiService';

const Calculator: React.FC = () => {
  const [value, setValue] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleCalculate = async () => {
    setLoading(true);
    const impact = await calculateImpact(value, 'water');
    setResult(impact);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-10">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">ماشین حساب اگه</h2>
        <p className="text-slate-500">محاسبه کن که تغییرات کوچک تو چقدر بزرگن</p>
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-50">
        <div className="space-y-6">
          <label className="block text-center text-lg font-medium text-slate-700">
            اگه بشه من هر روز <span className="text-emerald-600 font-bold text-2xl mx-2">{value}</span> دقیقه کمتر دوش بگیرم...
          </label>
          
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={value}
            onChange={(e) => setValue(parseInt(e.target.value))}
            className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />

          <button 
            onClick={handleCalculate}
            disabled={loading}
            className="w-full py-5 bg-emerald-600 text-white rounded-3xl font-bold text-xl hover:bg-emerald-700 transition-all disabled:opacity-50"
          >
            {loading ? 'درحال محاسبه...' : 'محاسبه اگه'}
          </button>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-emerald-800 text-center text-lg font-medium leading-relaxed"
          >
            {result}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Calculator;
