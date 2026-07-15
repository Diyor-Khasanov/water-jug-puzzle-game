"use client";

import React, { useState } from "react";
import { CircularControl } from "../buttons/CircularControl";
import { Volume2, VolumeX, Music, Music2, Clock, Menu } from "lucide-react";

export const GameControls: React.FC = () => {
  const [soundOn, setSoundOn] = useState(true);
  const [musicOn, setMusicOn] = useState(true);
  const [timerActive, setTimerActive] = useState(false);

  return (
    <div className="flex items-center gap-2.5 z-20 select-none">
      <CircularControl
        icon={soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        ariaLabel="Toggle Sound Effects"
        onClick={() => setSoundOn(!soundOn)}
        isActive={soundOn}
      />
      <CircularControl
        icon={musicOn ? <Music size={15} /> : <Music2 size={15} />}
        ariaLabel="Toggle Background Music"
        onClick={() => setMusicOn(!musicOn)}
        isActive={musicOn}
      />
      <CircularControl
        icon={<Clock size={15} />}
        ariaLabel="Toggle Gameplay Timer"
        onClick={() => setTimerActive(!timerActive)}
        isActive={timerActive}
      />
      <CircularControl
        icon={<Menu size={15} />}
        ariaLabel="Open Game Menu"
        onClick={() => alert("Menu opened!")}
      />
    </div>
  );
};
