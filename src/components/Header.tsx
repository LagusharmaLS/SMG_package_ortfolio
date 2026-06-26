import React from 'react';
import { motion } from 'motion/react';
import { Award, ArrowRight, LayoutGrid, Sparkles, Monitor } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative w-full max-w-[1500px] mx-auto px-4 pt-12 pb-8 text-center z-10" id="showcase-header">
      {/* Background Glows for Depth */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] -z-20 pointer-events-none" />
      <div className="absolute top-10 right-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] -z-20 pointer-events-none" />

      {/* Main Portfolio Canvas Window Container */}
      <motion.div 
        className="relative w-full rounded-[2.5rem] border border-slate-800 bg-slate-950/65 backdrop-blur-xl shadow-2xl overflow-hidden mb-10 group"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Subtle Tech Grid / Blueprint Background */}
        <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />

        {/* Portfolio Designer Canvas Body */}
        <div className="relative p-8 sm:p-12 flex flex-col items-center justify-center min-h-[340px] overflow-hidden">
          {/* Animating Core Glow Orbs directly underneath the logos */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            {/* Animating Amber Radial Gradient Orb */}
            <motion.div 
              className="absolute w-[250px] h-[250px] sm:w-[450px] sm:h-[450px] rounded-full bg-amber-500/5 mix-blend-screen blur-[60px]"
              animate={{
                scale: [1, 1.15, 1],
                x: [-15, 15, -15],
                y: [-10, 10, -10],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            {/* Animating Cyan Radial Gradient Orb */}
            <motion.div 
              className="absolute w-[250px] h-[250px] sm:w-[450px] sm:h-[450px] rounded-full bg-cyan-500/5 mix-blend-screen blur-[60px]"
              animate={{
                scale: [1.15, 1, 1.15],
                x: [15, -15, 15],
                y: [10, -10, 10],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* Floating Logo Showcase Panel */}
          <div className="relative z-10 flex flex-col items-center space-y-8">
            
            {/* Elegant Joint Logo Set Display */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 md:gap-16 bg-slate-900/40 p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-slate-800/85 shadow-3xl relative backdrop-blur-md w-full max-w-[280px] sm:max-w-none mx-auto">
              {/* Outer decorative design corner brackets */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-700 pointer-events-none" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-slate-700 pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-slate-700 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-700 pointer-events-none" />

              {/* Filmera Logo Container (Amber/Gold Theme) */}
              <motion.div 
                className="relative cursor-pointer group/logo"
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {/* Back glow shadow */}
                <div className="absolute inset-0 rounded-3xl bg-amber-500/20 blur-xl opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                <div className="relative w-28 h-28 xs:w-36 xs:h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden border border-amber-500/30 group-hover/logo:border-amber-400 bg-gradient-to-br from-[#030712] via-slate-950 to-amber-950/45 flex-shrink-0 transition-all duration-300 shadow-[0_0_30px_rgba(245,158,11,0.1)] group-hover/logo:shadow-[0_0_40px_rgba(245,158,11,0.25)] flex items-center justify-center p-2">
                  <img 
                    src="/src/assets/images/filmera.png" 
                    alt="Filmera Logo" 
                    className="w-full h-full object-contain" 
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Light reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover/logo:translate-x-full transition-transform duration-1000 ease-out" />
                </div>
                {/* Decorative Tech Tag */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-950/90 border border-amber-500/30 px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono tracking-widest text-amber-300/95 font-bold whitespace-nowrap shadow-md">
                  DESIGN DIRECTION
                </div>
              </motion.div>
              
              {/* Central Connect Link - Mobile (Vertical) */}
              <div className="flex sm:hidden flex-col items-center justify-center space-y-1">
                <div className="h-8 w-px bg-gradient-to-b from-transparent via-slate-700 to-slate-700 relative">
                  <motion.div 
                    className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <LayoutGrid className="w-5 h-5 text-slate-600 animate-pulse" />
                <div className="h-8 w-px bg-gradient-to-b from-slate-700 via-slate-700 to-transparent relative">
                  <motion.div 
                    className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]"
                    animate={{ bottom: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </div>

              {/* Central Connect Link - Desktop (Horizontal) */}
              <div className="hidden sm:flex items-center justify-center space-x-2">
                <div className="w-12 md:w-20 h-px bg-gradient-to-r from-transparent via-slate-700 to-slate-700 relative">
                  <motion.div 
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                    animate={{ left: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <LayoutGrid className="w-5 h-5 text-slate-600 animate-pulse" />
                <div className="w-12 md:w-20 h-px bg-gradient-to-r from-slate-700 via-slate-700 to-transparent relative">
                  <motion.div 
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]"
                    animate={{ right: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </div>
              
              {/* SMG Logo Container (Cyan Theme) */}
              <motion.div 
                className="relative cursor-pointer group/logo"
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {/* Back glow shadow */}
                <div className="absolute inset-0 rounded-3xl bg-cyan-500/20 blur-xl opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                <div className="relative w-28 h-28 xs:w-36 xs:h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden border border-cyan-500/30 group-hover/logo:border-cyan-400 bg-gradient-to-br from-[#030712] via-slate-950 to-cyan-950/45 flex-shrink-0 transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.1)] group-hover/logo:shadow-[0_0_40px_rgba(6,182,212,0.25)] flex items-center justify-center p-2">
                  <img 
                    src="/src/assets/images/smg.png" 
                    alt="SMG Logo" 
                    className="w-full h-full object-contain" 
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Light reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover/logo:translate-x-full transition-transform duration-1000 ease-out" />
                </div>
                {/* Decorative Tech Tag */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-950/90 border border-cyan-500/30 px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono tracking-widest text-cyan-300/95 font-bold whitespace-nowrap shadow-md">
                  CORE INFRASTRUCTURE
                </div>
              </motion.div>
            </div>

            {/* Title & Metadata Block representing a highly curated proposal folder */}
            <div className="text-center space-y-3 max-w-2xl px-4">
              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-tight uppercase">
                Package Details <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-slate-200 to-cyan-400">& Cost Estimator</span>
              </h1>
              <p className="text-xs sm:text-sm font-sans text-slate-400 max-w-lg mx-auto leading-relaxed">
                A luxury creative venture mapping high-fidelity visionary brand layouts to robust, bulletproof enterprise systems. Select a package and calculate precise deployment expenses dynamically.
              </p>
            </div>

            {/* Live Indicator Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {/* Collaboration Tag */}
              <div className="relative group px-5 py-2 rounded-full border border-amber-500/25 bg-amber-950/15 hover:border-amber-400/40 transition-all duration-300">
                <div className="relative flex items-center space-x-2">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] font-mono font-bold tracking-widest text-amber-200 uppercase">
                    FILMERA DESIGN
                  </span>
                </div>
              </div>

              {/* Active Pipeline Joint Badge */}
              <div className="px-4 py-2 rounded-full border border-slate-800 bg-slate-900/60 flex items-center space-x-2 text-[10px] font-mono tracking-widest text-slate-400">
                <Monitor className="w-3.5 h-3.5 text-cyan-400" />
                <span>INTERACTIVE LAB PIPELINE</span>
              </div>

              {/* SMG Core Tag */}
              <div className="relative group px-5 py-2 rounded-full border border-cyan-500/25 bg-cyan-950/15 hover:border-cyan-400/40 transition-all duration-300">
                <div className="relative flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-200 uppercase">
                    SMG CODEBASE
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Joint Path Breadcrumb Visual Flow */}
      <motion.div 
        className="flex items-center justify-center space-x-3 py-2.5 px-5 max-w-sm sm:max-w-md mx-auto bg-slate-900/35 rounded-full border border-slate-800/80 text-xs font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <span className="text-amber-400 font-bold tracking-wider">FILMERA (ARTISTRY)</span>
        <ArrowRight className="w-4 h-4 text-slate-600 animate-pulse" />
        <span className="text-cyan-400 font-bold tracking-wider">SMG (LOGIC)</span>
      </motion.div>
    </header>
  );
}
