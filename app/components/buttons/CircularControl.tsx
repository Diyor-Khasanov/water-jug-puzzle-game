"use client";

import React from "react";
import { motion } from "framer-motion";

interface CircularControlProps {
  icon: React.ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  isActive?: boolean;
}

export const CircularControl: React.FC<CircularControlProps> = ({
  icon,
  onClick,
  ariaLabel,
  isActive = false,
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1, boxShadow: "0 0 12px #FFD700" }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`relative w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFD700] select-none ${
        isActive
          ? "bg-gradient-to-br from-[#8B6508] to-[#FFD700] border-[#FFD700] text-black shadow-[0_0_10px_rgba(255,215,0,0.6)]"
          : "bg-gradient-to-br from-[#2D1B18] via-[#1F1210] to-[#140B0A] border-[#8B6508] text-[#C5A059] hover:border-[#FFD700] hover:text-[#FFF]"
      }`}
    >
      {/* Ornate Inner Rim */}
      <div className="absolute inset-[1px] border border-[#D4AF37]/20 rounded-full pointer-events-none" />
      <span className="relative z-10 w-4 h-4 flex items-center justify-center text-sm font-semibold">
        {icon}
      </span>
    </motion.button>
  );
};
