"use client";

import React, { useState } from "react";
import { GameFrame } from "./components/layout/GameFrame";
import { DesertBackground } from "./components/layout/DesertBackground";
import { LeftSidebar } from "./components/sidebar/LeftSidebar";
import { RightSidebar } from "./components/sidebar/RightSidebar";
import { LevelBanner } from "./components/ui/LevelBanner";
import { GameControls } from "./components/game/GameControls";
import { StonePillar } from "./components/game/StonePillar";
import { StonePlatform } from "./components/game/StonePlatform";
import { BronzeFaucet } from "./components/game/BronzeFaucet";
import { GlassJugsContainer } from "./components/game/GlassJugsContainer";
import { BottomBanner } from "./components/ui/BottomBanner";
import { INITIAL_JUG_STATES } from "./constants/game";

export default function Home() {
  const [movesCount, setMovesCount] = useState(0);
  const [historyList, setHistoryList] = useState<string[]>([]);

  const handlePourSuccess = (fromCapacity: number, toCapacity: number, poured: number) => {
    setMovesCount((prev) => prev + 1);
    setHistoryList((prev) => [
      ...prev,
      `Poured ${poured}L from ${fromCapacity}L to ${toCapacity}L`,
    ]);
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-zinc-950 p-2 sm:p-4 overflow-hidden select-none">
      {/* 16:9 Premium Decorative Outer Frame container */}
      <GameFrame>
        {/* Layer 1: Semi-blurred sunset Desert Vector Artwork Background */}
        <DesertBackground />

        {/* Layer 2: Top Decorative Banner Header & Controls Grid */}
        <div className="relative w-full flex items-center justify-between px-2 z-30 select-none pointer-events-auto h-16">
          <div className="w-[24%]" /> {/* Left alignment Spacer */}
          <LevelBanner level="LEVEL 7" difficulty="Intermediate" />
          <div className="w-[24%] flex justify-end">
            <GameControls />
          </div>
        </div>

        {/* Layer 3: Main Layout Panels Grid */}
        <div className="relative w-full flex-1 flex justify-between px-2 py-1 gap-2 overflow-hidden z-20 pointer-events-auto">
          {/* Left Side Status Sidebar */}
          <LeftSidebar movesCount={movesCount} bestMovesList="4L / 7L / 10L" />

          {/* Center Interactive Gameplay Area */}
          <div className="relative flex-1 flex flex-col justify-end items-center overflow-hidden">
            {/* Ancient Greek/Egyptian Stone Pillars & Pedestals */}
            <StonePillar />
            <StonePlatform />

            {/* Glowing Flowing Water Bronze Faucet */}
            <BronzeFaucet />

            {/* Interactive Thick Transparent Glass Jugs Container */}
            <GlassJugsContainer
              jugStates={INITIAL_JUG_STATES}
              onPourSuccess={handlePourSuccess}
            />
          </div>

          {/* Right Side Guide Sidebar */}
          <RightSidebar historyList={historyList} />
        </div>

        {/* Layer 4: Bottom Gold Instruction Bar */}
        <BottomBanner />
      </GameFrame>
    </div>
  );
}
