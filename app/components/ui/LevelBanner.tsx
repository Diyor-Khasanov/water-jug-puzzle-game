import React from "react";

interface LevelBannerProps {
  level?: string;
  difficulty?: string;
}

export const LevelBanner: React.FC<LevelBannerProps> = ({
  level = "LEVEL 7",
  difficulty = "Intermediate",
}) => {
  return (
    <div className="relative w-48 h-14 flex flex-col items-center justify-center select-none filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
      {/* Golden Banner Background SVG for a custom fantasy banner */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 192 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Banner Body */}
        <path
          d="M 12 6 L 180 6 L 172 44 L 96 52 L 20 44 Z"
          fill="url(#bannerBodyGrad)"
          stroke="#D4AF37"
          strokeWidth="2"
        />
        {/* Banner Left Ribbon End */}
        <path
          d="M 12 6 L 2 20 L 12 34 L 20 20 Z"
          fill="url(#bannerRibbonGrad)"
          stroke="#8B6508"
          strokeWidth="1.5"
        />
        {/* Banner Right Ribbon End */}
        <path
          d="M 180 6 L 190 20 L 180 34 L 172 20 Z"
          fill="url(#bannerRibbonGrad)"
          stroke="#8B6508"
          strokeWidth="1.5"
        />
        {/* Small gold diamond in the exact center bottom */}
        <path
          d="M 96 46 L 99 49 L 96 52 L 93 49 Z"
          fill="#FFD700"
        />
        {/* Horizontal gold accent line */}
        <line x1="30" y1="12" x2="162" y2="12" stroke="#FFD700" strokeWidth="1" opacity="0.4" />

        <defs>
          <linearGradient id="bannerBodyGrad" x1="96" y1="6" x2="96" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3E1A11" />
            <stop offset="30%" stopColor="#2A0F0A" />
            <stop offset="100%" stopColor="#140503" />
          </linearGradient>
          <linearGradient id="bannerRibbonGrad" x1="96" y1="6" x2="96" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B6508" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#553A04" />
          </linearGradient>
        </defs>
      </svg>

      {/* Banner Texts */}
      <div className="relative z-10 flex flex-col items-center justify-center mt-0.5">
        <h2 className="text-sm font-black tracking-widest text-[#FFD700] uppercase font-serif drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.9)]">
          {level}
        </h2>
        <span className="text-[9px] tracking-widest font-extrabold text-[#F5E6C4] uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] mt-0.5">
          {difficulty}
        </span>
      </div>
    </div>
  );
};
