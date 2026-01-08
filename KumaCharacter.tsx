
import React from 'react';

interface KumaCharacterProps {
  expression: 'happy' | 'thinking' | 'sad' | 'surprised';
  message?: string;
}

const KumaCharacter: React.FC<KumaCharacterProps> = ({ expression, message }) => {
  return (
    <div className="flex flex-col items-center mb-8">
      {/* Speech Bubble */}
      {message && (
        <div className="relative bg-white border-4 border-pink-200 rounded-3xl p-4 mb-6 max-w-xs shadow-md z-10">
          <p className="text-lg font-gaegu text-gray-700 text-center">{message}</p>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[20px] border-t-pink-200"></div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[16px] border-t-white"></div>
        </div>
      )}

      {/* Fluffy Teddy Bear SVG */}
      <div className="w-56 h-56 relative animate-float">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            {/* Fur Texture Gradient */}
            <radialGradient id="furGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#EAD8B1" /> {/* Warm Beige */}
              <stop offset="85%" stopColor="#D4C095" /> {/* Darker Beige for edge */}
              <stop offset="100%" stopColor="#C2AE85" />
            </radialGradient>
            
            {/* Fluffy Edge Filter */}
            <filter id="fuzzy" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
            </filter>
            
            {/* Soft Shadow */}
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
               <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
               <feOffset dx="2" dy="2" result="offsetblur" />
               <feComponentTransfer>
                  <feFuncA type="linear" slope="0.3" />
               </feComponentTransfer>
               <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
               </feMerge>
            </filter>
          </defs>
          
          {/* Main Body with Fuzzy Filter */}
          <g filter="url(#fuzzy)">
             {/* Ears */}
            <circle cx="45" cy="55" r="24" fill="url(#furGradient)" />
            <circle cx="155" cy="55" r="24" fill="url(#furGradient)" />
            
            {/* Head */}
            <circle cx="100" cy="100" r="70" fill="url(#furGradient)" />
            
            {/* Paws */}
            <circle cx="35" cy="160" r="22" fill="url(#furGradient)" />
            <circle cx="165" cy="160" r="22" fill="url(#furGradient)" />
          </g>

          {/* Inner Ear Details (Less fuzzy) */}
          <circle cx="45" cy="55" r="12" fill="#C2AE85" opacity="0.5" filter="url(#fuzzy)" />
          <circle cx="155" cy="55" r="12" fill="#C2AE85" opacity="0.5" filter="url(#fuzzy)" />

          {/* Snout (Clean shape for readability) */}
          <ellipse cx="100" cy="115" rx="28" ry="22" fill="#FFF8E7" />
          
          {/* Face Elements */}
          <g>
             {/* Eyes (Larger and further apart) */}
             <circle cx="70" cy="105" r="9" fill="#4A3728" />
             <circle cx="73" cy="102" r="3" fill="white" opacity="0.8" />
             
             <circle cx="130" cy="105" r="9" fill="#4A3728" />
             <circle cx="133" cy="102" r="3" fill="white" opacity="0.8" />

             {/* Nose */}
             <path d="M 94 112 Q 100 108 106 112 Q 100 120 94 112 Z" fill="#5D4037" />
             <path d="M 100 120 L 100 125" stroke="#5D4037" strokeWidth="2" />
          </g>

          {/* Cheeks (Adjusted for wider eyes) */}
          <circle cx="55" cy="115" r="10" fill="#FFAB91" opacity="0.4" filter="url(#fuzzy)" />
          <circle cx="145" cy="115" r="10" fill="#FFAB91" opacity="0.4" filter="url(#fuzzy)" />

          {/* Expressions */}
          <g stroke="#5D4037" strokeWidth="2.5" fill="none" strokeLinecap="round">
            {expression === 'happy' && (
               <path d="M 92 125 Q 100 132 108 125" />
            )}
            {expression === 'sad' && (
                <path d="M 92 130 Q 100 122 108 130" />
            )}
            {expression === 'surprised' && (
               <circle cx="100" cy="128" r="6" />
            )}
            {expression === 'thinking' && (
               <path d="M 94 128 L 106 128" />
            )}
          </g>
          
          {/* Decorative Bow Tie */}
          <g transform="translate(100, 165)" fill="#A1887F">
             <path d="M -15 -8 L 0 0 L -15 8 L -15 -8 Z" />
             <path d="M 15 -8 L 0 0 L 15 8 L 15 -8 Z" />
             <circle cx="0" cy="0" r="4" fill="#8D6E63" />
          </g>

        </svg>
      </div>
    </div>
  );
};

export default KumaCharacter;
