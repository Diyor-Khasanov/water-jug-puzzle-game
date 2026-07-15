import React from "react";

export const BottomBanner: React.FC = () => {
  return (
    <div className="relative w-full h-[75px] mt-auto flex flex-col items-center justify-center select-none filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] z-20">
      {/* Decorative Golden / Bronze horizontal layout frame */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 75"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Main Base panel */}
        <path
          d="M 50 15 L 950 15 L 930 65 L 70 65 Z"
          fill="url(#bottomBannerGrad)"
          stroke="#D4AF37"
          strokeWidth="1.5"
        />
        {/* Left Side decorative wing */}
        <path
          d="M 10 20 L 50 15 L 70 65 L 30 55 Z"
          fill="url(#bottomBannerWingGrad)"
          stroke="#8B6508"
          strokeWidth="1"
        />
        {/* Right Side decorative wing */}
        <path
          d="M 990 20 L 950 15 L 930 65 L 970 55 Z"
          fill="url(#bottomBannerWingGrad)"
          stroke="#8B6508"
          strokeWidth="1"
        />

        <defs>
          <linearGradient id="bottomBannerGrad" x1="500" y1="15" x2="500" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3E1A11" />
            <stop offset="40%" stopColor="#210A07" />
            <stop offset="100%" stopColor="#0E0201" />
          </linearGradient>
          <linearGradient id="bottomBannerWingGrad" x1="500" y1="15" x2="500" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B6508" />
            <stop offset="100%" stopColor="#3D2903" />
          </linearGradient>
        </defs>
      </svg>

      {/* Instructional texts */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-0.5 mt-2">
        <h3 className="text-xs font-black tracking-[0.25em] text-[#FFD700] uppercase font-serif drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.9)]">
          TAP A JUG TO POUR WATER
        </h3>
        <p className="text-[9px] tracking-widest font-extrabold text-[#F5E6C4]/85 uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
          Plan your moves. Use logic. Reach the exact amount.
        </p>
      </div>
    </div>
  );
};
