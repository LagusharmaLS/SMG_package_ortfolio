import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crown, Code, ArrowRight, Layers, Settings, ShieldAlert, Cpu } from 'lucide-react';
import { COLLABORATORS_INFO } from '../data';

export default function BrandCollaborators() {
  const [activeTab, setActiveTab] = useState<'filmera' | 'smg'>('filmera');
  const [pipelineStep, setPipelineStep] = useState(0);

  const pipelineSteps = [
    {
      title: '1. Visionary Design (Filmera)',
      description: 'UX wireframing, custom typography, corporate aesthetics mapping, and color psychology strategy.',
      icon: Crown,
      color: 'text-amber-400'
    },
    {
      title: '2. Code Architecture (SMG)',
      description: 'Converting high-fidelity static screens into highly responsive React component libraries & clean TypeScript structures.',
      icon: Code,
      color: 'text-cyan-400'
    },
    {
      title: '3. Data Operations (SMG)',
      description: 'Setting up optimal API routes, database collections (Firestore/Cloud SQL), and secure authentication.',
      icon: Cpu,
      color: 'text-indigo-400'
    },
    {
      title: '4. Pipeline Orchestration (SMG)',
      description: 'Deploying static sites and dockerized environments with automated testing and perpetual system audits.',
      icon: Settings,
      color: 'text-emerald-400'
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8" id="corporate-profile">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wider">
          Alliance Dynamics
        </h3>
        <p className="text-xs font-mono text-slate-500 mt-1 uppercase tracking-widest">
          Who designs your project, and who keeps it running?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mb-10">
        {/* Interactive Dual Bio Column */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Tab Switches */}
            <div className="flex space-x-2 p-1 bg-slate-900 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('filmera')}
                className={`flex-1 py-2 rounded-lg font-mono text-xs font-semibold tracking-wider transition-all uppercase flex items-center justify-center space-x-1.5 ${
                  activeTab === 'filmera' 
                    ? 'bg-amber-400 text-black font-bold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                <span>FILMERA</span>
              </button>
              <button
                onClick={() => setActiveTab('smg')}
                className={`flex-1 py-2 rounded-lg font-mono text-xs font-semibold tracking-wider transition-all uppercase flex items-center justify-center space-x-1.5 ${
                  activeTab === 'smg' 
                    ? 'bg-cyan-400 text-black font-bold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>SMG CODE</span>
              </button>
            </div>

            {/* Bios content with animation */}
            <div className="min-h-[220px]">
              <AnimatePresence mode="wait">
                {activeTab === 'filmera' ? (
                  <motion.div
                    key="filmera-bio"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 bg-amber-950/10 border border-amber-500/20 rounded-2xl h-full flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-amber-500/30 bg-black flex-shrink-0">
                          <img 
                            src="/src/assets/images/filmera.png" 
                            alt="Filmera" 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-amber-500 tracking-widest uppercase block leading-none">
                            {COLLABORATORS_INFO.filmera.role}
                          </span>
                          <h4 className="text-lg font-display font-bold text-amber-400 mt-1 uppercase leading-none">
                            {COLLABORATORS_INFO.filmera.name}
                          </h4>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed font-sans">
                        {COLLABORATORS_INFO.filmera.description}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">
                        Brand Strengths
                      </p>
                      <ul className="space-y-1 text-[11px] text-slate-400 list-disc pl-4 font-sans">
                        {COLLABORATORS_INFO.filmera.specialties.map((spec, i) => (
                          <li key={i}>{spec}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="smg-bio"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 bg-cyan-950/10 border border-cyan-500/20 rounded-2xl h-full flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-cyan-500/30 bg-black flex-shrink-0">
                          <img 
                            src="/src/assets/images/smg.png" 
                            alt="SMG" 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase block leading-none">
                            {COLLABORATORS_INFO.smg.role}
                          </span>
                          <h4 className="text-lg font-display font-bold text-cyan-400 mt-1 uppercase leading-none">
                            {COLLABORATORS_INFO.smg.name}
                          </h4>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed font-sans">
                        {COLLABORATORS_INFO.smg.description}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">
                        Engineering Strengths
                      </p>
                      <ul className="space-y-1 text-[11px] text-slate-400 list-disc pl-4 font-sans">
                        {COLLABORATORS_INFO.smg.specialties.map((spec, i) => (
                          <li key={i}>{spec}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Concept to Code Interactive Pipeline column */}
        <div className="md:col-span-7 p-6 bg-slate-950/40 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-6">
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest mb-1">
              THE DEVELOPMENT PIPELINE
            </h4>
            <p className="text-xs text-slate-400">
              Interactive project journey mapping Filmera&apos;s blueprints to SMG&apos;s active containers.
            </p>
          </div>

          {/* Interactive Steps list */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {pipelineSteps.map((step, idx) => {
              const active = idx === pipelineStep;
              const IconComp = step.icon;
              return (
                <button
                  key={idx}
                  onClick={() => setPipelineStep(idx)}
                  className={`p-3 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between space-y-3 ${
                    active 
                      ? 'bg-slate-900 border-cyan-500/30 ring-1 ring-cyan-500/20 text-white' 
                      : 'bg-slate-950/20 border-slate-800 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg w-fit ${
                    active ? 'bg-cyan-500/10 text-cyan-400' : 'bg-slate-900 text-slate-500'
                  }`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold truncate uppercase">
                    Step {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step Detail Explanation Panel */}
          <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800/80 min-h-[110px] flex items-start space-x-3">
            {React.createElement(pipelineSteps[pipelineStep].icon, {
              className: `w-5 h-5 mt-0.5 flex-shrink-0 ${pipelineSteps[pipelineStep].color}`
            })}
            <div>
              <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wide">
                {pipelineSteps[pipelineStep].title}
              </h5>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed mt-1">
                {pipelineSteps[pipelineStep].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
