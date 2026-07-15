import React from "react";

interface BronzeCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const BronzeCard: React.FC<BronzeCardProps> = ({ title, children, className = "" }) => {
  return (
    <div
      className={`relative flex flex-col bg-gradient-to-br from-[#2D1B18] via-[#1F1210] to-[#140B0A] border-2 border-[#8B6508] rounded-xl p-3 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_3px_rgba(255,215,0,0.2)] overflow-hidden transition-all duration-300 hover:shadow-[0_12px_25px_rgba(212,175,55,0.25)] hover:border-[#D4AF37] ${className}`}
    >
      {/* Decorative inner golden thin border */}
      <div className="absolute inset-1 border border-[#D4AF37]/20 rounded-lg pointer-events-none" />

      {/* Header section if title provided */}
      {title && (
        <div className="relative mb-2 text-center border-b border-[#D4AF37]/20 pb-1">
          <h3 className="text-[10px] tracking-widest font-extrabold text-[#D4AF37] uppercase select-none font-serif">
            {title}
          </h3>
          {/* Decorative small gold diamonds on the sides of the header text */}
          <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/40 bg-[#8B6508]" />
          <div className="absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/40 bg-[#8B6508]" />
        </div>
      )}

      {/* Content wrapper */}
      <div className="relative flex-1 flex flex-col justify-center items-center z-10">
        {children}
      </div>

      {/* Corner accents inside card */}
      <div className="absolute top-1.5 left-1.5 w-1 h-1 bg-[#D4AF37] rounded-full opacity-60" />
      <div className="absolute top-1.5 right-1.5 w-1 h-1 bg-[#D4AF37] rounded-full opacity-60" />
      <div className="absolute bottom-1.5 left-1.5 w-1 h-1 bg-[#D4AF37] rounded-full opacity-60" />
      <div className="absolute bottom-1.5 right-1.5 w-1 h-1 bg-[#D4AF37] rounded-full opacity-60" />
    </div>
  );
};
