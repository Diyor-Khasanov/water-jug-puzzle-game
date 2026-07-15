"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { JugState } from "../../types/game";

interface GlassJugsContainerProps {
  jugStates: JugState[];
  onPourSuccess?: (fromCapacity: number, toCapacity: number, poured: number) => void;
}

export const GlassJugsContainer: React.FC<GlassJugsContainerProps> = ({
  jugStates: initialStates,
  onPourSuccess,
}) => {
  const [jugs, setJugs] = useState<JugState[]>(initialStates);
  const [selectedJugId, setSelectedJugId] = useState<number | null>(null);

  const handleJugClick = (jugId: number) => {
    if (selectedJugId === null) {
      if (jugs.find((j) => j.id === jugId)?.currentAmount === 0) {
        return;
      }
      setSelectedJugId(jugId);
    } else {
      if (selectedJugId !== jugId) {
        pourWater(selectedJugId, jugId);
      }
      setSelectedJugId(null);
    }
  };

  const pourWater = (fromId: number, toId: number) => {
    setJugs((prevJugs) => {
      const source = prevJugs.find((j) => j.id === fromId);
      const target = prevJugs.find((j) => j.id === toId);

      if (!source || !target) return prevJugs;

      const pourAmount = Math.min(
        source.currentAmount,
        target.capacity - target.currentAmount
      );

      if (pourAmount <= 0) return prevJugs;

      if (onPourSuccess) {
        onPourSuccess(source.capacity, target.capacity, pourAmount);
      }

      return prevJugs.map((j) => {
        if (j.id === fromId) {
          return { ...j, currentAmount: j.currentAmount - pourAmount };
        }
        if (j.id === toId) {
          return { ...j, currentAmount: j.currentAmount + pourAmount };
        }
        return j;
      });
    });
  };

  return (
    <div className="absolute inset-x-0 bottom-[47px] h-[210px] flex items-end justify-center gap-10 z-20 px-8">
      {jugs.map((jug) => {
        const isSelected = selectedJugId === jug.id;
        const fillPercentage = (jug.currentAmount / jug.capacity) * 100;

        let dimensions = { width: "w-28", height: "h-48" };
        if (jug.capacity === 7) {
          dimensions = { width: "w-24", height: "h-40" };
        } else if (jug.capacity === 4) {
          dimensions = { width: "w-20", height: "h-32" };
        }

        return (
          <motion.div
            key={jug.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleJugClick(jug.id)}
            className={`relative ${dimensions.width} ${dimensions.height} flex flex-col justify-end items-center cursor-pointer rounded-t-[14px] rounded-b-[24px] select-none transition-all duration-300 ${
              isSelected
                ? "shadow-[0_0_25px_#38BDF8] border-2 border-[#38BDF8]"
                : "border-2 border-white/20 shadow-[0_15px_30px_rgba(0,0,0,0.5),inset_0_1px_4px_rgba(255,255,255,0.15)]"
            } bg-white/5 backdrop-blur-[2px] overflow-hidden group`}
            aria-label={`${jug.capacity} Liter Jug, containing ${jug.currentAmount} Liters`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleJugClick(jug.id);
              }
            }}
          >
            {/* Jug Rim / Top Lip Accent */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-white/25 rounded-t-[12px] border-b border-white/10 flex justify-center items-center">
              <div className="w-[85%] h-[4px] bg-white/30 rounded-full" />
            </div>

            {/* Reflection Shine Layer */}
            <div className="absolute top-4 right-1.5 w-1.5 bottom-6 bg-gradient-to-l from-white/35 to-transparent rounded-full filter blur-[0.5px]" />
            <div className="absolute top-6 left-2 w-1.5 h-16 bg-gradient-to-r from-white/10 to-transparent rounded-full" />

            {/* Inner dynamic Blue Water Body */}
            <motion.div
              initial={{ height: "0%" }}
              animate={{ height: `${fillPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1D4ED8]/85 via-[#3B82F6]/90 to-[#60A5FA]/95 rounded-b-[20px] overflow-hidden"
            >
              {fillPercentage > 0 && (
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#FFF]/40 to-transparent flex justify-center overflow-hidden">
                  <div className="w-[200%] h-full bg-[linear-gradient(to_right,#FFF_0%,transparent_50%,#FFF_100%)] bg-[size:60px_100%] animate-[flow_2s_infinite_linear] opacity-40" />
                </div>
              )}

              <div className="absolute bottom-0 right-3 top-0 w-3 bg-gradient-to-l from-white/20 to-transparent blur-[1px]" />
              <div className="absolute bottom-0 left-3 top-0 w-2 bg-gradient-to-r from-white/10 to-transparent" />
            </motion.div>

            {/* Glass Thickness Outer Outline Accent */}
            <div className="absolute inset-1.5 border border-white/5 rounded-b-[18px] rounded-t-[10px] pointer-events-none" />

            {/* Volume label text */}
            <div className="relative z-10 flex flex-col items-center mb-6 pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              <span className="text-xl font-black text-white group-hover:scale-110 transition-transform tracking-tight">
                {jug.currentAmount}L
              </span>
              <span className="text-[10px] font-extrabold text-[#D4AF37] uppercase tracking-wider mt-0.5">
                MAX {jug.capacity}L
              </span>
            </div>

            {/* Shine glow effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
          </motion.div>
        );
      })}
    </div>
  );
};
