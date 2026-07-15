"use client";

import React, { useState } from "react";
import { BronzeCard } from "../cards/BronzeCard";
import { Lightbulb, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface RightSidebarProps {
  historyList: string[];
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  historyList = [],
}) => {
  const [showSteps, setShowSteps] = useState(false);

  const steps = [
    "Fill the 10L jug from the source",
    "Pour water from 10L jug into 7L jug",
    "Pour water from 7L jug into 4L jug",
  ];

  return (
    <aside className="w-[24%] h-full flex flex-col justify-between gap-3 z-20">
      {/* Card 1: Hint */}
      <BronzeCard title="HINT" className="flex-[2.4] min-h-[190px]">
        <div className="flex flex-col items-center justify-between h-full py-1">
          {/* Bulb Icon with soft golden glow */}
          <div className="relative w-10 h-10 flex items-center justify-center bg-[#FFD700]/10 rounded-full border border-[#FFD700]/30 shadow-[0_0_12px_rgba(255,215,0,0.2)] animate-pulse">
            <Lightbulb className="w-5 h-5 text-[#FFD700]" />
          </div>

          {!showSteps ? (
            <p className="text-[11px] font-semibold text-[#F5E6C4] text-center max-w-[150px] leading-relaxed mt-2">
              Fill the 10L jug,
              <br />
              then pour into
              <br />
              the 7L jug.
            </p>
          ) : (
            <div className="flex flex-col gap-1.5 w-full mt-2 text-left">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-1 items-start text-[9px] text-[#F5E6C4] font-medium leading-tight">
                  <ChevronRight size={10} className="text-[#FFD700] shrink-0 mt-0.5" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}

          {/* Golden Interactive Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 10px #FFD700" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSteps(!showSteps)}
            className="w-full mt-3 py-1.5 px-3 bg-gradient-to-r from-[#8B6508] via-[#FFD700] to-[#8B6508] text-black font-extrabold text-[10px] tracking-widest rounded border border-black uppercase shadow-md transition-all cursor-pointer"
          >
            {showSteps ? "HIDE STEPS" : "SHOW STEPS"}
          </motion.button>
        </div>
      </BronzeCard>

      {/* Card 2: History */}
      <BronzeCard title="HISTORY" className="flex-[2.4] min-h-[190px]">
        <div className="flex flex-col items-center justify-center h-full w-full py-1">
          {historyList.length === 0 ? (
            <span className="text-[11px] italic font-semibold text-[#C5A059] uppercase select-none">
              No moves yet.
            </span>
          ) : (
            <div className="flex flex-col gap-1.5 w-full overflow-y-auto max-h-[130px] pr-1 scrollbar-thin">
              {historyList.map((move, index) => (
                <div
                  key={index}
                  className="w-full py-1 px-1.5 bg-black/30 border border-[#8B6508]/30 rounded text-[9px] text-[#F5E6C4] flex items-center justify-between"
                >
                  <span className="font-semibold text-[#C5A059]">Move #{index + 1}</span>
                  <span>{move}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </BronzeCard>
    </aside>
  );
};
