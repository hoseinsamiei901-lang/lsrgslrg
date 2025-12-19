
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
    <div className={`flex flex-col items-center justify-center ${className}`} style={{ width: width || 'auto' }}>
      <div className="relative group p-2">
        {/* Glow effect behind logo */}
        <div className="absolute inset-0 bg-purple-400/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {!error ? (
          <img 
            src="logo10.png" 
            alt="اگه بشه" 
            className="relative z-10 w-full h-auto object-contain transition-all duration-500 transform group-hover:scale-110 drop-shadow-2xl"
            onError={() => setError(true)}
            style={{ maxHeight: height || 'none' }}
          />
        ) : (
          <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-2xl">
            <span className="text-white font-black text-2xl">اگه</span>
          </div>
        )}
      </div>
      
      {showSlogan && (
        <span className="mt-3 text-[10px] md:text-xs font-black text-[#FFA000] tracking-[0.2em] uppercase whitespace-nowrap opacity-80 group-hover:opacity-100 transition-opacity">
          با اگه میشه که بشه
        </span>
      )}
    </div>
  );
};

export default Logo;
