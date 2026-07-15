import React from "react";

export const DesertBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden">
      {/* Sky Gradient (sunset theme: orange to dark indigo) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2d1b4e] via-[#6b2c3c] via-[#bd5134] via-[#e2843b] to-[#f4be72]" />

      {/* Warm Golden Glow / Lighting source in upper right */}
      <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] rounded-full bg-gradient-to-br from-[#ffe79a] via-[#f7a040]/50 to-transparent blur-3xl opacity-80" />

      {/* Ambient Sun */}
      <div className="absolute top-[10%] right-[15%] w-36 h-36 rounded-full bg-[#ffefa3] shadow-[0_0_80px_rgba(255,239,163,0.8)] opacity-90 blur-[1px]" />

      {/* SVG Layer containing Mountains, Ancient City, Dunes, Palm Trees, Oasis */}
      <svg
        className="absolute inset-0 w-full h-full opacity-80 filter blur-[1.5px] scale-[1.02] transform transition-transform"
        viewBox="0 0 1200 680"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Distant Mountains */}
        <path
          d="M -50 480 L 120 320 L 280 430 L 450 290 L 620 400 L 780 260 L 980 390 L 1120 280 L 1250 450 L 1250 680 L -50 680 Z"
          fill="url(#mountainGrad)"
        />

        {/* Ancient City / Palace Silhouette (sitting on top of far hills) */}
        {/* Left Side Small Spires */}
        <rect x="250" y="320" width="12" height="60" fill="#4d1b28" />
        <path d="M 250 320 L 256 300 L 262 320 Z" fill="#4d1b28" />

        <rect x="270" y="340" width="18" height="40" fill="#421422" />
        <path d="M 270 340 L 279 315 L 288 340 Z" fill="#421422" />

        {/* Grand Palace Domes & Spires (Center-Right, aligned with background) */}
        <rect x="700" y="230" width="10" height="90" fill="#360f1b" />
        <circle cx="705" cy="230" r="8" fill="#360f1b" />
        <path d="M 701 222 L 705 200 L 709 222 Z" fill="#360f1b" />

        <rect x="740" y="210" width="45" height="110" fill="#2c0a14" />
        <path d="M 740 210 Q 762.5 160 785 210 Z" fill="#2c0a14" /> {/* Big onion dome */}
        <path d="M 762.5 165 L 762.5 145 Z" stroke="#2c0a14" strokeWidth="3" />

        <rect x="810" y="240" width="14" height="80" fill="#3a111e" />
        <circle cx="817" cy="240" r="10" fill="#3a111e" />
        <path d="M 813 230 L 817 210 L 821 230 Z" fill="#3a111e" />

        {/* Walls and battlements connecting towers */}
        <rect x="680" y="290" width="170" height="40" fill="#330c18" />
        {/* Battlements details */}
        <rect x="685" y="280" width="10" height="10" fill="#330c18" />
        <rect x="705" y="280" width="10" height="10" fill="#330c18" />
        <rect x="725" y="280" width="10" height="10" fill="#330c18" />
        <rect x="795" y="280" width="10" height="10" fill="#330c18" />
        <rect x="835" y="280" width="10" height="10" fill="#330c18" />

        {/* Mid-ground Sand Dunes */}
        <path
          d="M -50 540 Q 250 420 550 500 T 1150 440 Q 1200 450 1250 480 L 1250 680 L -50 680 Z"
          fill="url(#duneGradFar)"
        />
        <path
          d="M -50 590 Q 350 490 750 560 T 1250 520 L 1250 680 L -50 680 Z"
          fill="url(#duneGradMid)"
        />

        {/* Oasis (Water body in center-right valley) */}
        <ellipse cx="850" cy="575" rx="140" ry="25" fill="url(#oasisGrad)" opacity="0.9" />
        {/* Oasis reflections & shine */}
        <ellipse cx="840" cy="573" rx="90" ry="8" fill="#ffe29d" opacity="0.5" />

        {/* Palm Trees silhouette around Oasis */}
        {/* Tree 1 */}
        <path d="M 730 575 Q 720 540 705 500" stroke="#2c0a14" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 705 500 Q 675 490 655 495" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 705 500 Q 685 475 665 470" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 705 500 Q 705 465 710 450" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 705 500 Q 725 475 745 470" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 705 500 Q 735 495 755 505" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* Tree 2 */}
        <path d="M 950 580 Q 965 540 985 490" stroke="#2c0a14" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M 985 490 Q 955 480 935 485" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 985 490 Q 965 465 945 460" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 985 490 Q 985 455 990 440" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 985 490 Q 1005 465 1025 460" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 985 490 Q 1015 485 1035 495" stroke="#2c0a14" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* Foreground Sand Dunes */}
        <path
          d="M -50 640 Q 450 560 900 640 T 1250 600 L 1250 680 L -50 680 Z"
          fill="url(#duneGradClose)"
        />

        {/* Defs for gradients */}
        <defs>
          <linearGradient id="mountainGrad" x1="600" y1="260" x2="600" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#411d33" />
            <stop offset="100%" stopColor="#752e3e" />
          </linearGradient>
          <linearGradient id="duneGradFar" x1="600" y1="420" x2="600" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8d3d3a" />
            <stop offset="100%" stopColor="#cf633a" />
          </linearGradient>
          <linearGradient id="duneGradMid" x1="600" y1="490" x2="600" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c55a36" />
            <stop offset="100%" stopColor="#ea9046" />
          </linearGradient>
          <linearGradient id="duneGradClose" x1="600" y1="560" x2="600" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#df7a39" />
            <stop offset="100%" stopColor="#f3be6a" />
          </linearGradient>
          <linearGradient id="oasisGrad" x1="850" y1="550" x2="850" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a5a75" />
            <stop offset="100%" stopColor="#2ca3bd" />
          </linearGradient>
        </defs>
      </svg>

      {/* Cloud 1 */}
      <div className="absolute top-[15%] left-[10%] w-60 h-8 bg-gradient-to-r from-transparent via-[#ffe8bf]/30 to-transparent blur-md animate-[float_35s_infinite_linear]" />
      {/* Cloud 2 */}
      <div className="absolute top-[25%] right-[20%] w-80 h-10 bg-gradient-to-r from-transparent via-[#ffe8bf]/25 to-transparent blur-lg animate-[float_45s_infinite_linear_reverse]" />

      {/* Overlay Ambient Warmth Mask */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#9c4a22]/10 via-[#d37d32]/10 to-transparent mix-blend-overlay" />
    </div>
  );
};
