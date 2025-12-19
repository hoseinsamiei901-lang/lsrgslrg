
import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  showSlogan?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", width, height, showSlogan = false }) => {
  const [error, setError] = useState(false);

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`} style={{ width: width || 'auto' }}>
      <div className="relative p-2 overflow-visible flex items-center justify-center">
        {/* Deep Glow Effect */}
        <div className="absolute inset-0 bg-purple-500/20 blur-[30px] rounded-full scale-110 pointer-events-none" />
        
        {!error ? (
          <img 
            src="logo10.png" 
            alt="اگه بشه" 
            className="relative z-10 w-full h-auto object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-105"
            onError={() => setError(true)}
            style={{ maxHeight: height || 'none', minWidth: '40px' }}
          />
        ) : (
          <div className="relative z-10 w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-800 rounded-xl flex items-center justify-center shadow-2xl border border-white/10">
            <span className="text-white font-black text-xl">اگه</span>
          </div>
        )}
      </div>
      
      {showSlogan && (
        <span className="mt-4 text-[9px] font-black text-[#FFA000] tracking-[0.3em] uppercase whitespace-nowrap opacity-60">
          POWERED BY CONSCIOUSNESS
        </span>
      )}
    </div>
  );
};

export default Logo;
