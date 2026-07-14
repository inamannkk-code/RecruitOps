import React from 'react';

export default function Logo({ showText = false, className = "", symbolSize = "h-8" }) {
  return (
    <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
      {/* Monogram Symbol */}
      <svg 
        viewBox="0 0 160 120" 
        className={`${symbolSize} w-auto fill-current overflow-visible`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Accent Blue Gradient for the Arrow */}
          <linearGradient id="loj-arrow-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E73FF" />
            <stop offset="100%" stopColor="#00C2FF" />
          </linearGradient>
          {/* Accent Blue Gradient for the Dot */}
          <linearGradient id="loj-dot-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E73FF" />
            <stop offset="100%" stopColor="#0052FF" />
          </linearGradient>
        </defs>

        {/* L Letter - Deep Navy */}
        <path
          d="M 28 20 
             H 58 
             V 67 
             H 82 
             V 85 
             H 48 
             A 20 20 0 0 1 28 65 
             Z"
          fill="#0A1F5C"
          className="transition-colors duration-300 group-hover:fill-slate-800"
        />

        {/* J Letter - Deep Navy */}
        <path
          d="M 88 85 
             H 116 
             A 20 20 0 0 0 136 65 
             V 26 
             H 106 
             V 63 
             H 88 
             Z"
          fill="#0A1F5C"
          className="transition-colors duration-300 group-hover:fill-slate-800"
        />

        {/* Diagonal Upward-Right Growth Arrow - Blue Gradient */}
        <g 
          className="transition-transform duration-300 ease-out transform group-hover:translate-x-[4px] group-hover:translate-y-[-4px]"
        >
          <path
            d="M 88 78 
               L 88 38 
               L 75 48 
               L 95 20 
               L 97 22 
               L 88 78 
               Z"
            fill="url(#loj-arrow-gradient)"
          />
        </g>

        {/* Blue Dot above J stem */}
        <circle 
          cx="121" 
          cy="10" 
          r="10.5" 
          fill="url(#loj-dot-gradient)"
          className="transition-all duration-300 group-hover:scale-110"
        />
      </svg>

      {/* Optional Text Lockup */}
      {showText && (
        <div className="flex flex-col select-none">
          <span className="font-headline text-lg font-bold tracking-wider text-[#0A1F5C] leading-none uppercase">
            Land of Jobs
          </span>
          <span className="text-[8px] tracking-[0.2em] font-medium text-gray-400 mt-1 uppercase">
            RecruitOps Platform
          </span>
        </div>
      )}
    </div>
  );
}
