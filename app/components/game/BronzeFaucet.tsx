import React from "react";

export const BronzeFaucet: React.FC = () => {
  return (
    <div className="absolute left-[36%] bottom-[290px] w-28 h-20 z-20 pointer-events-none select-none">
      {/* Decorative Wall Mounting Plate */}
      <div className="absolute left-[-4px] top-6 w-5 h-10 bg-gradient-to-r from-[#5C3E21] via-[#D4AF37] to-[#8B6508] border border-black rounded shadow-md" />

      {/* Main Pipe/Faucet Body */}
      <div className="absolute left-1 top-7 w-20 h-5 bg-gradient-to-b from-[#A0522D] via-[#FFD700] to-[#5C2E0B] border border-black rounded-r-md shadow-md">
        {/* Reflection Highlights */}
        <div className="absolute top-[2px] left-0 w-full h-[1px] bg-[#FFF]/40" />
        <div className="absolute bottom-[2px] left-0 w-full h-[1.5px] bg-[#000]/60" />
      </div>

      {/* Downward Spout Curved Piece */}
      <div className="absolute left-[64px] top-7 w-8 h-10 bg-gradient-to-br from-[#A0522D] via-[#FFD700] to-[#5C2E0B] border border-black rounded-b-xl shadow-md">
        {/* Inner shadow & highlights */}
        <div className="absolute top-[2px] left-[2px] w-[3px] h-[5px] bg-white/40 rounded-full" />
        {/* Spout Lip / Rim */}
        <div className="absolute bottom-0 left-[-2px] w-[36px] h-3 bg-gradient-to-r from-[#8B6508] via-[#FFD700] to-[#5C2E0B] border border-black rounded-md" />
      </div>

      {/* Rotating Valve Wheel */}
      <div className="absolute left-6 top-0 w-12 h-12 flex items-center justify-center filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
        {/* Valve Axle */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3 h-4 bg-gradient-to-r from-[#8B6508] to-[#5C2E0B] border border-black" />

        {/* Valve Wheel Ring */}
        <div className="absolute w-10 h-10 rounded-full border-[3px] border-[#8B2500] bg-gradient-to-tr from-[#CD3700] to-[#FF4500] flex items-center justify-center animate-[spin_12s_infinite_linear]">
          {/* Wheel Spokes */}
          <div className="absolute w-[2px] h-8 bg-[#8B2500]" />
          <div className="absolute w-8 h-[2px] bg-[#8B2500]" />
          <div className="absolute w-6 h-6 rounded-full border-[2px] border-[#8B2500]" />
          {/* Central Bolt */}
          <div className="absolute w-2 h-2 rounded-full bg-[#FFD700] border border-black" />
        </div>
      </div>

      {/* Liquid Stream (Animated flowing water from the spout) */}
      <div className="absolute left-[72px] top-[45px] w-5 h-[160px] overflow-hidden z-10 flex items-center justify-center">
        {/* Main Flow Column */}
        <div className="absolute inset-x-[1px] top-0 bottom-0 bg-gradient-to-r from-[#60A5FA]/60 via-[#93C5FD]/90 to-[#2563EB]/60 rounded-full flex flex-col items-center">
          {/* Sparkling animated water wave line */}
          <div className="w-full h-full bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.8)_50%,transparent_100%)] bg-[size:100%_40px] animate-[flow_1s_infinite_linear]" />
        </div>

        {/* Highlight center stream line */}
        <div className="absolute left-[8px] top-0 bottom-0 w-[4px] bg-[#FFF]/60 rounded-full blur-[0.5px]" />

        {/* Ripples, splashes, and droplets at the bottom endpoint */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-[#60A5FA] rounded-full filter blur-[1px] animate-pulse opacity-80" />
        {/* Splash droplets */}
        <div className="absolute bottom-4 left-[-2px] w-2 h-2 bg-[#93C5FD]/80 rounded-full animate-[bounce_0.6s_infinite_alternate]" />
        <div className="absolute bottom-8 right-[0px] w-1.5 h-1.5 bg-[#93C5FD]/80 rounded-full animate-[bounce_0.8s_infinite_alternate_reverse]" />
      </div>
    </div>
  );
};
