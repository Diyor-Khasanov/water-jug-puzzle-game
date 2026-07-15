import React from "react";
import { BronzeCard } from "../cards/BronzeCard";

interface LeftSidebarProps {
  movesCount: number;
  bestMovesList: string;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  movesCount = 0,
  bestMovesList = "4L / 7L / 10L",
}) => {
  return (
    <aside className="w-[24%] h-full flex flex-col justify-between gap-3 z-20">
      {/* Card 1: Logo */}
      <BronzeCard className="flex-[1.1] min-h-[90px] justify-center text-center">
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xl filter drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">💧</span>
            <h1 className="text-lg font-black tracking-wide bg-gradient-to-r from-[#FFF] via-[#FFE5A3] to-[#D4AF37] bg-clip-text text-transparent uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] font-serif">
              Aqua Quest
            </h1>
          </div>
          <p className="text-[10px] tracking-widest font-semibold text-[#C5A059] uppercase select-none">
            Water Jug Puzzle
          </p>
        </div>
      </BronzeCard>

      {/* Card 2: Objective */}
      <BronzeCard title="OBJECTIVE" className="flex-[1.6] min-h-[140px]">
        <div className="flex flex-col items-center justify-between h-full py-1">
          <p className="text-xs font-semibold text-[#F5E6C4] text-center max-w-[150px] leading-relaxed drop-shadow">
            Measure exactly 4L of water.
          </p>

          {/* Detailed Clay Pot Vector SVG illustration */}
          <div className="relative w-16 h-18 my-2 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]">
            <svg
              className="w-full h-full"
              viewBox="0 0 64 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Rim/Lip of Clay Pot */}
              <ellipse cx="32" cy="10" rx="14" ry="4" fill="url(#clayRimGrad)" stroke="#3E1A11" strokeWidth="2" />
              {/* Inner depth */}
              <ellipse cx="32" cy="10" rx="10" ry="2" fill="#240A05" />
              {/* Neck */}
              <path
                d="M18 10 C18 18, 22 22, 14 36 C8 46, 8 58, 16 66 C22 72, 42 72, 48 66 C56 58, 56 46, 50 36 C42 22, 46 18, 46 10 Z"
                fill="url(#clayPotGrad)"
                stroke="#3E1A11"
                strokeWidth="2.5"
              />
              {/* Highlights and texture bands on Clay Pot */}
              <path d="M12 40 Q32 46 52 40" stroke="#FF9E79" strokeWidth="1.5" opacity="0.35" fill="none" />
              <path d="M10 48 Q32 55 54 48" stroke="#7A3221" strokeWidth="2" opacity="0.5" fill="none" />
              <path d="M14 58 Q32 64 50 58" stroke="#FF9E79" strokeWidth="1" opacity="0.2" fill="none" />

              {/* Subtle shining reflection on the side */}
              <path
                d="M18 20 C19 32, 14 44, 20 60"
                stroke="#FFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.2"
                fill="none"
              />

              {/* Clay Pot Gradients */}
              <defs>
                <linearGradient id="clayRimGrad" x1="18" y1="6" x2="46" y2="14" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#A0522D" />
                  <stop offset="50%" stopColor="#CD853F" />
                  <stop offset="100%" stopColor="#8B4513" />
                </linearGradient>
                <linearGradient id="clayPotGrad" x1="10" y1="10" x2="54" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D2691E" />
                  <stop offset="35%" stopColor="#CD853F" />
                  <stop offset="70%" stopColor="#A0522D" />
                  <stop offset="100%" stopColor="#5C2E0B" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing L-value displayed inside/on top of the clay pot */}
            <span className="absolute text-base font-extrabold text-[#FFEBB2] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] tracking-wider mt-2 select-none">
              4L
            </span>
          </div>
        </div>
      </BronzeCard>

      {/* Card 3: Best Moves */}
      <BronzeCard title="BEST MOVES" className="flex-[1.1] min-h-[90px]">
        <div className="flex flex-col items-center justify-center gap-1.5 py-1">
          <span className="text-xl font-bold text-[#FFF] drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
            —
          </span>
          <span className="text-[11px] tracking-wider font-semibold text-[#C5A059] uppercase select-none">
            {bestMovesList}
          </span>
        </div>
      </BronzeCard>

      {/* Card 4: Moves */}
      <BronzeCard title="MOVES" className="flex-[1.1] min-h-[90px]">
        <div className="flex flex-col items-center justify-center py-1">
          <span className="text-3xl font-black text-[#FFE5A3] drop-shadow-[0_0_10px_rgba(255,215,0,0.4)] font-mono animate-pulse">
            {movesCount}
          </span>
        </div>
      </BronzeCard>
    </aside>
  );
};
