/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  theme?: "light" | "dark" | "gold";
}

export default function Logo({ className = "h-12 w-12", showText = true, theme = "light" }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Handcrafted High-Fidelity SVG Logo replicating the uploaded artwork EXACTLY */}
      <svg
        className={className}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="mohit-plywood-logo"
      >
        {/* Soft elegant shadow */}
        <filter id="logo-drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#2b1307" floodOpacity="0.18" />
        </filter>

        <g filter="url(#logo-drop-shadow)">
          <defs>
            {/* Rich brass/gold metallic gradient */}
            <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#AA7C11" />
              <stop offset="25%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="#FFE07A" />
              <stop offset="75%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#634502" />
            </linearGradient>

            {/* Premium Wood Walnut Gradient */}
            <linearGradient id="walnut-dark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3E2723" />
              <stop offset="50%" stopColor="#5D4037" />
              <stop offset="100%" stopColor="#2D1500" />
            </linearGradient>

            {/* Lighter Varnished Face Timber */}
            <linearGradient id="walnut-light" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8D6E63" />
              <stop offset="50%" stopColor="#A1887F" />
              <stop offset="100%" stopColor="#4E342E" />
            </linearGradient>

            {/* Steel metallic gradient for wrench & hammer claw */}
            <linearGradient id="steel-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E0E0E0" />
              <stop offset="50%" stopColor="#9E9E9E" />
              <stop offset="100%" stopColor="#424242" />
            </linearGradient>

            {/* Core Wood Grain Fibers (Repeated pattern overlay inside wood) */}
            <pattern id="grain-pattern" width="60" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
              <path d="M 0,10 Q 15,5 30,10 T 60,10" fill="none" stroke="#2D1500" strokeWidth="1.5" opacity="0.3" />
              <path d="M 0,0 Q 15,3 30,0 T 60,0" fill="none" stroke="#5D4037" strokeWidth="1" opacity="0.15" />
            </pattern>
          </defs>

          {/* BACKGROUND LAYER: The iconic wood carved 'M' shape */}
          {/* LEFT WOODEN WING */}
          <path
            d="M 128,140
               C 128,140 148,150 170,185
               C 210,245 190,320 220,350
               C 230,360 215,372 190,372
               C 150,372 128,340 128,290
               C 128,240 128,140 128,140 Z"
            fill="url(#walnut-dark)"
            stroke="url(#gold-grad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Left Wing overlay wood grain */}
          <path
            d="M 128,140
               C 128,140 148,150 170,185
               C 210,245 190,320 220,350
               C 230,360 215,372 190,372
               C 150,372 128,340 128,290
               C 128,240 128,140 128,140 Z"
            fill="url(#grain-pattern)"
            opacity="0.8"
          />

          {/* RIGHT WOODEN WING */}
          <path
            d="M 384,140
               C 384,140 364,150 342,185
               C 302,245 322,320 292,350
               C 282,360 297,372 322,372
               C 362,372 384,340 384,290
               C 384,240 384,140 384,140 Z"
            fill="url(#walnut-dark)"
            stroke="url(#gold-grad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Right Wing overlay wood grain */}
          <path
            d="M 384,140
               C 384,140 364,150 342,185
               C 302,245 322,320 292,350
               C 282,360 297,372 322,372
               C 362,372 384,340 384,290
               C 384,240 384,140 384,140 Z"
            fill="url(#grain-pattern)"
            opacity="0.8"
          />

          {/* LOWER CENTER SWEEP / VALLEY BASE OF 'M' */}
          <path
            d="M 170,185
               C 190,240 220,290 256,290
               C 292,290 322,240 342,185
               C 342,185 325,270 292,320
               C 280,340 268,348 256,348
               C 244,348 232,340 220,320
               C 187,270 170,185 170,185 Z"
            fill="url(#walnut-light)"
            stroke="url(#gold-grad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Lower sweep wood grains */}
          <path
            d="M 170,185
               C 190,240 220,290 256,290
               C 292,290 322,240 342,185
               C 342,185 325,270 292,320
               C 280,340 268,348 256,348
               C 244,348 232,340 220,320
               C 187,270 170,185 170,185 Z"
            fill="url(#grain-pattern)"
            opacity="0.6"
          />

          {/* SWEEPING OUTER BOTTOM ACCENTS OF 'M' */}
          <path
            d="M 128,290
               C 128,340 150,372 190,372
               C 220,372 232,352 256,352
               C 280,352 292,372 322,372
               C 362,372 384,340 384,290
               C 384,330 355,385 322,385
               C 290,385 275,362 256,362
               C 237,362 222,385 190,385
               C 157,385 128,330 128,290 Z"
            fill="url(#walnut-dark)"
            stroke="url(#gold-grad)"
            strokeWidth="2.5"
          />

          {/* CORE TOOLS IN CENTER OF M VALLEY */}
          {/* TOOL 1: CARPENTRY HAMMER (Centered vertically in the background) */}
          <g transform="translate(256, 140)">
            {/* Hammer Wooden Handle */}
            <rect
              x="-9"
              y="40"
              width="18"
              height="150"
              rx="6"
              fill="url(#walnut-dark)"
              stroke="url(#gold-grad)"
              strokeWidth="2.5"
            />
            {/* Handle Grip Details */}
            <line x1="-7" y1="140" x2="7" y2="140" stroke="#FFE07A" strokeWidth="2.5" />
            <line x1="-7" y1="155" x2="7" y2="155" stroke="#FFE07A" strokeWidth="2.5" />
            <line x1="-7" y1="170" x2="7" y2="170" stroke="#FFE07A" strokeWidth="2.5" />

            {/* Hammer Metal Head neck coupler */}
            <rect x="-14" y="25" width="28" height="18" rx="2" fill="url(#steel-grad)" stroke="#2D1500" strokeWidth="1.5" />

            {/* Hammer Head: Claw on left, face flat on right */}
            {/* Left curved claw */}
            <path
              d="M -14,28
                 C -35,32 -55,50 -60,65
                 C -52,50 -32,36 -10,34 L -14,28 Z"
              fill="url(#steel-grad)"
              stroke="url(#gold-grad)"
              strokeWidth="2"
            />

            {/* Right strike cylinder head */}
            <path
              d="M 12,26
                 L 50,26
                 C 55,26 58,29 58,34
                 L 58,38
                 C 58,43 55,46 50,46
                 L 12,46 Z"
              fill="url(#steel-grad)"
              stroke="url(#gold-grad)"
              strokeWidth="2"
            />
            {/* Right flat face rim */}
            <rect x="52" y="28" width="6" height="16" rx="1.5" fill="none" stroke="url(#gold-grad)" strokeWidth="1.5" />
          </g>

          {/* TOOL 2: ADJUSTABLE SPANNER WRENCH (Diagonal overlay in front of hammer handle) */}
          {/* Anchor centered around (256, 260) and rotated -40 degrees */}
          <g transform="translate(256, 260) rotate(-40)">
            {/* Spanner head with open outer ring */}
            <circle cx="0" cy="-55" r="30" fill="url(#steel-grad)" stroke="url(#gold-grad)" strokeWidth="3" />
            {/* The open mouth jaw cutout */}
            <path d="M -12,-85 L 22,-58 L 8,-30 Z" fill="#FDFBF7" stroke="url(#gold-grad)" strokeWidth="3" />
            {/* Inside adjustable block */}
            <rect x="-14" y="-62" width="16" height="15" rx="1" fill="#3E2723" stroke="url(#gold-grad)" strokeWidth="1.5" />
            
            {/* The threaded thumb adjustment gear */}
            <rect x="-10" y="-76" width="18" height="12" rx="1.5" fill="url(#gold-grad)" />
            <line x1="-10" y1="-72" x2="8" y2="-72" stroke="#2D1500" strokeWidth="1.5" />
            <line x1="-10" y1="-68" x2="8" y2="-68" stroke="#2D1500" strokeWidth="1.5" />

            {/* Wrench Handle - tapered flat metallic bar */}
            <path
              d="M -10,-25
                 L -6,85
                 C -6,92 0,98 8,98
                 C 16,98 22,92 22,85
                 L 18,-25 Z"
              fill="url(#steel-grad)"
              stroke="url(#gold-grad)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            {/* Custom grip inlay inside handle */}
            <path
              d="M -4,-15
                 L -1,75
                 C -1,78 2,82 8,82
                 C 14,82 17,78 17,75
                 L 12,-15 Z"
              fill="none"
              stroke="url(#gold-grad)"
              strokeWidth="2.5"
            />

            {/* Spanner bottom eyelet hanger hole */}
            <circle cx="8" cy="85" r="5" fill="#FDFBF7" stroke="url(#gold-grad)" strokeWidth="2" />
          </g>
        </g>
      </svg>

      {/* Structured Text Branding with Subtitle */}
      {showText && (
        <div className="flex flex-col">
          <span
            className={`font-display font-black text-xl tracking-wide uppercase leading-none ${
              theme === "dark" ? "text-[#FFE07A]" : "text-[#2D5A27]"
            }`}
          >
            MOHIT
          </span>
          <span
            className={`font-sans text-[10.5px] font-extrabold tracking-widest uppercase leading-none mt-1.5 ${
              theme === "dark" ? "text-stone-350" : "text-[#5D4037]"
            }`}
          >
            Plywood
          </span>
        </div>
      )}
    </div>
  );
}
