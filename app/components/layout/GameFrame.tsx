import React from "react";

interface GameFrameProps {
  children: React.ReactNode;
}

export const GameFrame: React.FC<GameFrameProps> = ({ children }) => {
  return (
    <div className="relative w-full h-full max-w-[1280px] max-h-[720px] aspect-[16/9] flex flex-col overflow-hidden bg-zinc-950 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-[#8B6508]">
      {/* Decorative Outer Gold Frame Border */}
      <div className="absolute inset-0 border-8 border-double border-[#D4AF37] pointer-events-none rounded-[10px] z-40" />

      {/* Decorative Ornate Corners */}
      {/* Top Left Corner */}
      <div className="absolute top-2 left-2 w-10 h-10 border-t-4 border-l-4 border-[#FFD700] z-50 pointer-events-none">
        <div className="absolute top-1 left-1 w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_10px_#FFD700]" />
      </div>
      {/* Top Right Corner */}
      <div className="absolute top-2 right-2 w-10 h-10 border-t-4 border-r-4 border-[#FFD700] z-50 pointer-events-none">
        <div className="absolute top-1 right-1 w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_10px_#FFD700]" />
      </div>
      {/* Bottom Left Corner */}
      <div className="absolute bottom-2 left-2 w-10 h-10 border-b-4 border-l-4 border-[#FFD700] z-50 pointer-events-none">
        <div className="absolute bottom-1 left-1 w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_10px_#FFD700]" />
      </div>
      {/* Bottom Right Corner */}
      <div className="absolute bottom-2 right-2 w-10 h-10 border-b-4 border-r-4 border-[#FFD700] z-50 pointer-events-none">
        <div className="absolute bottom-1 right-1 w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_10px_#FFD700]" />
      </div>

      {/* Ornate Bronze Accents on Borders */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-gradient-to-b from-[#FFD700] to-[#8B6508] border border-black rounded-b-md shadow-md z-50 flex items-center justify-center pointer-events-none">
        <div className="w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_5px_#FFD700]" />
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-gradient-to-t from-[#FFD700] to-[#8B6508] border border-black rounded-t-md shadow-md z-50 flex items-center justify-center pointer-events-none">
        <div className="w-2 h-2 bg-[#FFD700] rounded-full shadow-[0_0_5px_#FFD700]" />
      </div>

      {/* Inner Soft Shadow for Depth */}
      <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] pointer-events-none z-30" />

      {/* Screen Content Wrapper */}
      <div className="relative w-full h-full flex flex-col p-4 z-10 overflow-hidden select-none select-none">
        {children}
      </div>
    </div>
  );
};
