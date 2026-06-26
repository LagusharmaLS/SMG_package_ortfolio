import React from 'react';
import { motion } from 'motion/react';
import { Check, X, FileText, Users, Sparkles } from 'lucide-react';
import { PackageDetail } from '../types';

interface PackageCardProps {
  pkg: PackageDetail;
  isSelected: boolean;
  onSelect: () => void;
  key?: string | number;
}

export default function PackageCard({ pkg, isSelected, onSelect }: PackageCardProps) {
  const isGold = pkg.colorTheme === 'gold';
  
  return (
    <motion.div
      onClick={onSelect}
      whileHover={{ 
        y: -12, 
        scale: 1.025,
        boxShadow: isGold 
          ? "0 25px 50px rgba(245, 158, 11, 0.25)" 
          : "0 25px 50px rgba(6, 182, 212, 0.25)"
      }}
      className={`relative cursor-pointer rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden h-full transition-[border-color,background-color] duration-300 ${
        isGold ? 'gold-glow-card' : 'blue-glow-card'
      } ${isSelected ? 'ring-2 ' + (isGold ? 'ring-amber-400 shadow-lg shadow-amber-500/20' : 'ring-cyan-400 shadow-lg shadow-cyan-500/20') : 'ring-1 ring-slate-800'}`}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      id={`package-card-${pkg.id}`}
    >
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 bg-radial from-transparent to-black/40 -z-10" />
      
      {/* Selected Indicator Badge */}
      {isSelected && (
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest flex items-center space-x-1 uppercase ${
          isGold ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
        }`}>
          <Sparkles className="w-3 h-3 animate-spin-slow" />
          <span>Active Selection</span>
        </div>
      )}

      <div>
        {/* Header Title */}
        <div className="mb-6">
          <p className={`text-xs font-mono font-bold tracking-widest uppercase mb-1 ${isGold ? 'text-amber-500' : 'text-cyan-400'}`}>
            {isGold ? 'STANDARD' : 'PRO'}
          </p>
          <h3 className="text-3xl font-display font-extrabold tracking-tight text-white">
            {pkg.name.split(' ')[0]} <span className={isGold ? 'text-amber-400' : 'text-cyan-400'}>{pkg.name.split(' ')[1]}</span>
          </h3>
          <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">
            {pkg.subtitle}
          </p>
        </div>

        {/* Separator */}
        <div className={`w-full h-px my-5 ${isGold ? 'bg-amber-500/10' : 'bg-cyan-500/10'}`} />

        {/* Feature List (Matches Image Details) */}
        <div className="space-y-4 mb-8">
          {/* WEBSITE */}
          <div className="flex items-center justify-between py-1 group">
            <span className="text-sm font-display tracking-widest text-slate-300 font-medium group-hover:text-white transition-colors">WEBSITE</span>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
              isGold ? 'border-amber-400/30 text-amber-400 bg-amber-500/10' : 'border-cyan-400/30 text-cyan-400 bg-cyan-500/10'
            }`}>
              <Check className="w-4 h-4" />
            </div>
          </div>
          <div className="h-[1px] bg-slate-900" />

          {/* APPLICATION */}
          <div className="flex items-center justify-between py-1 group">
            <span className="text-sm font-display tracking-widest text-slate-300 font-medium group-hover:text-white transition-colors">APPLICATION</span>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
              isGold ? 'border-amber-400/30 text-amber-400 bg-amber-500/10' : 'border-cyan-400/30 text-cyan-400 bg-cyan-500/10'
            }`}>
              <Check className="w-4 h-4" />
            </div>
          </div>
          <div className="h-[1px] bg-slate-900" />

          {/* SOFTWARE */}
          <div className="flex items-center justify-between py-1 group">
            <span className="text-sm font-display tracking-widest text-slate-300 font-medium group-hover:text-white transition-colors">SOFTWARE</span>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
              isGold ? 'border-amber-400/30 text-amber-400 bg-amber-500/10' : 'border-cyan-400/30 text-cyan-400 bg-cyan-500/10'
            }`}>
              <Check className="w-4 h-4" />
            </div>
          </div>
          <div className="h-[1px] bg-slate-900" />

          {/* MAINTENANCE */}
          <div className="flex items-center justify-between py-1 group">
            <span className="text-sm font-display tracking-widest text-slate-300 font-medium group-hover:text-white transition-colors">MAINTENANCE</span>
            {pkg.features.maintenance ? (
              <div className="w-6 h-6 rounded-full flex items-center justify-center border border-cyan-400/30 text-cyan-400 bg-cyan-500/10">
                <Check className="w-4 h-4" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full flex items-center justify-center border border-amber-400/30 text-amber-500/50 bg-amber-950/20">
                <X className="w-4 h-4" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Details Section (Matches visual block layout of reference poster) */}
      <div className="space-y-4">
        {/* Development Payment Block */}
        <div className={`p-4 rounded-2xl flex items-center space-x-4 border ${
          isGold ? 'bg-amber-950/20 border-amber-500/10' : 'bg-cyan-950/20 border-cyan-500/10'
        }`}>
          <div className={`p-3 rounded-xl border flex-shrink-0 ${
            isGold ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
          }`}>
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">DEVELOPMENT PAYMENT</p>
            <div className="flex items-baseline space-x-1">
              <span className={`text-3xl font-display font-extrabold ${isGold ? 'text-amber-400' : 'text-cyan-400'}`}>
                {pkg.devPaymentPercentage}%
              </span>
              <span className="text-[9px] font-mono text-slate-500 uppercase">OF PROJECT COST</span>
            </div>
          </div>
        </div>

        {/* Maintenance Payment Block (Only for Pro Package as in image) */}
        {!isGold && (
          <div className="p-4 rounded-2xl flex items-center space-x-4 border bg-cyan-950/20 border-cyan-500/10">
            <div className="p-3 rounded-xl border border-cyan-500/20 text-cyan-400 bg-cyan-500/10 flex-shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">MAINTENANCE PAYMENT</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-display font-extrabold text-cyan-400">
                  {pkg.maintenancePaymentPercentage}%
                </span>
                <span className="text-[9px] font-mono text-slate-500 uppercase leading-none">
                  OF PROJECT COST PER PERSON PER MONTH
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Quick Selection Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className={`w-full py-3 px-4 rounded-xl font-mono text-xs font-semibold tracking-widest transition-all duration-300 ${
            isSelected
              ? isGold 
                ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20' 
                : 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/20'
              : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
          }`}
        >
          {isSelected ? 'SELECTED PACKAGE' : 'CHOOSE THIS PACKAGE'}
        </button>
      </div>
    </motion.div>
  );
}
