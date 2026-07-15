import React from "react";

export const StonePillar: React.FC = () => {
  return (
    <div className="absolute left-[36%] bottom-[120px] w-24 h-56 z-10 flex flex-col justify-end filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)] pointer-events-none select-none">
      {/* Stone Pillar Body */}
      <div className="relative w-full h-full bg-gradient-to-r from-[#4E443F] via-[#6D635E] to-[#39312E] border-x-4 border-[#251E1C] flex flex-col">
        {/* Stone block cracks & lines texture */}
        <div className="absolute top-[20%] left-0 w-full h-[1px] bg-[#251E1C]/80" />
        <div className="absolute top-[20%] left-[40%] w-[1px] h-[30px] bg-[#251E1C]/80" />
        <div className="absolute top-[50%] left-0 w-full h-[1px] bg-[#251E1C]/80" />
        <div className="absolute top-[50%] left-[70%] w-[1px] h-[35px] bg-[#251E1C]/80" />
        <div className="absolute top-[80%] left-0 w-full h-[1px] bg-[#251E1C]/80" />

        {/* Subtle stone texture patterns using highlights */}
        <div className="absolute top-[10%] left-[10%] w-[3px] h-[20px] bg-white/10 rounded-full" />
        <div className="absolute top-[60%] right-[12%] w-[4px] h-[40px] bg-white/10 rounded-full" />
        <div className="absolute top-[35%] right-[25%] w-[15px] h-[3px] bg-white/10 rounded-full" />

        {/* Shadow from faucet */}
        <div className="absolute top-[15%] left-[20%] w-[60%] h-12 bg-black/40 blur-md rounded-full pointer-events-none" />
      </div>

      {/* Decorative Pillar Capital (Header Cap) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-gradient-to-r from-[#5F534D] via-[#7F746F] to-[#453B37] border-y-2 border-x-4 border-[#251E1C] rounded-sm shadow-md" />

      {/* Decorative Gold band on Pillar Cap */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[104px] h-1 bg-[#D4AF37]" />
    </div>
  );
};
