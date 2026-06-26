import React from 'react';
import { motion } from 'motion/react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#030712] flex items-center justify-center z-50 p-4">
      {/* Absolute design borders matching the brand's aesthetic */}
      <div className="absolute inset-4 border border-slate-900/60 rounded-[2rem] pointer-events-none" />
      
      <div className="main-container max-w-2xl w-full flex flex-col items-center">
        {/* Subtle branding accent at the top of loader */}
        <div className="mb-4 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-amber-500 uppercase">
            FILMERA ✕ SMG
          </span>
          <h3 className="text-xs font-mono tracking-widest text-slate-500 uppercase mt-1">
            INITIALIZING CORE PIPELINE
          </h3>
        </div>

        <motion.div 
          className="loader w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <defs>
              <linearGradient id="chipGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2d2d2d" />
                <stop offset="100%" stopColor="#0f0f0f" />
              </linearGradient>

              <linearGradient id="textGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#eeeeee" />
                <stop offset="100%" stopColor="#888888" />
              </linearGradient>

              <linearGradient id="pinGradient" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#bbbbbb" />
                <stop offset="50%" stopColor="#888888" />
                <stop offset="100%" stopColor="#555555" />
              </linearGradient>
            </defs>

            <g id="traces">
              <path d="M100 100 H200 V210 H326" className="trace-bg" />
              <path d="M100 100 H200 V210 H326" className="trace-flow purple" />

              <path d="M80 180 H180 V230 H326" className="trace-bg" />
              <path d="M80 180 H180 V230 H326" className="trace-flow blue" />

              <path d="M60 260 H150 V250 H326" className="trace-bg" />
              <path d="M60 260 H150 V250 H326" className="trace-flow yellow" />

              <path d="M100 350 H200 V270 H326" className="trace-bg" />
              <path d="M100 350 H200 V270 H326" className="trace-flow green" />

              <path d="M700 90 H560 V210 H474" className="trace-bg" />
              <path d="M700 90 H560 V210 H474" className="trace-flow blue" />

              <path d="M740 160 H580 V230 H474" className="trace-bg" />
              <path d="M740 160 H580 V230 H474" className="trace-flow green" />

              <path d="M720 250 H590 V250 H474" className="trace-bg" />
              <path d="M720 250 H590 V250 H474" className="trace-flow red" />

              <path d="M680 340 H570 V270 H474" className="trace-bg" />
              <path d="M680 340 H570 V270 H474" className="trace-flow yellow" />
            </g>

            <rect
              x="330"
              y="190"
              width="140"
              height="100"
              rx="20"
              ry="20"
              fill="url(#chipGradient)"
              stroke="#222"
              strokeWidth="3"
              filter="drop-shadow(0 0 6px rgba(0,0,0,0.8))"
            />

            <g>
              <rect
                x="322"
                y="205"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
              <rect
                x="322"
                y="225"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
              <rect
                x="322"
                y="245"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
              <rect
                x="322"
                y="265"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
            </g>

            <g>
              <rect
                x="470"
                y="205"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
              <rect
                x="470"
                y="225"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
              <rect
                x="470"
                y="245"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
              <rect
                x="470"
                y="265"
                width="8"
                height="10"
                fill="url(#pinGradient)"
                rx="2"
              />
            </g>

            <text
              x="400"
              y="245"
              fontFamily="monospace"
              fontSize="20"
              fontWeight="bold"
              fill="url(#textGradient)"
              textAnchor="middle"
              alignmentBaseline="middle"
              letterSpacing="1"
            >
              LOADING
            </text>

            <circle cx="100" cy="100" r="5" fill="#1e293b" />
            <circle cx="80" cy="180" r="5" fill="#1e293b" />
            <circle cx="60" cy="260" r="5" fill="#1e293b" />
            <circle cx="100" cy="350" r="5" fill="#1e293b" />

            <circle cx="700" cy="90" r="5" fill="#1e293b" />
            <circle cx="740" cy="160" r="5" fill="#1e293b" />
            <circle cx="720" cy="250" r="5" fill="#1e293b" />
            <circle cx="680" cy="340" r="5" fill="#1e293b" />
          </svg>
        </motion.div>
        
        {/* Subtle description tag */}
        <div className="mt-2 text-slate-600 text-[10px] font-mono tracking-widest uppercase">
          Establish System-Integrated Workspace • Ready 2026
        </div>
      </div>
    </div>
  );
}
