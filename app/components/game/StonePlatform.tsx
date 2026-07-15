import React from "react";

export const StonePlatform: React.FC = () => {
  return (
    <div className="absolute bottom-[35px] left-[26%] w-[48%] h-12 z-10 flex flex-col items-center filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.9)] pointer-events-none select-none">
      {/* Platform Top Deck Surface */}
      <div className="w-full h-3 bg-gradient-to-r from-[#504642] via-[#756A65] to-[#3B322F] border-t-2 border-b border-[#D4AF37]/30 rounded-t-lg" />

      {/* Main Platform Block Body */}
      <div className="relative w-[98%] h-9 bg-gradient-to-r from-[#423935] via-[#5C514D] to-[#2E2522] border-x-4 border-b-4 border-[#211A18] flex items-center justify-around">
        {/* Stone blocks division seams */}
        <div className="absolute top-0 bottom-0 left-[33%] w-[2px] bg-[#1A1412]" />
        <div className="absolute top-0 bottom-0 left-[66%] w-[2px] bg-[#1A1412]" />

        {/* Crack lines on Platform */}
        <div className="absolute top-3 left-[15%] w-6 h-[1px] bg-black/60 rotate-12" />
        <div className="absolute top-4 left-[45%] w-[1px] h-4 bg-black/60" />
        <div className="absolute bottom-2 right-[20%] w-8 h-[1px] bg-black/60 -rotate-6" />

        {/* Highlights */}
        <div className="absolute top-[2px] left-[5%] w-[40%] h-[1px] bg-white/10" />
        <div className="absolute top-[2px] right-[5%] w-[40%] h-[1px] bg-white/10" />
      </div>

      {/* Base Foundation Shadow block */}
      <div className="w-[94%] h-1.5 bg-[#171210]" />
    </div>
  );
};
