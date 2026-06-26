import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { DollarSign, Sliders, Calculator, Users, Info, ShieldCheck } from 'lucide-react';
import { PackageDetail, PackageType } from '../types';

interface CostCalculatorProps {
  packages: PackageDetail[];
  selectedPackageId: PackageType;
  onChangePackage: (id: PackageType) => void;
  projectCost: number;
  onChangeProjectCost: (cost: number) => void;
  teamSize: number;
  onChangeTeamSize: (size: number) => void;
}

export default function CostCalculator({
  packages,
  selectedPackageId,
  onChangePackage,
  projectCost,
  onChangeProjectCost,
  teamSize,
  onChangeTeamSize
}: CostCalculatorProps) {
  const selectedPkg = packages.find(p => p.id === selectedPackageId)!;
  const isGold = selectedPkg.colorTheme === 'gold';

  // State for calculation details
  const [devPayment, setDevPayment] = useState(0);
  const [maintenancePerPerson, setMaintenancePerPerson] = useState(0);
  const [totalMonthlyMaintenance, setTotalMonthlyMaintenance] = useState(0);

  useEffect(() => {
    // Development payment: Standard 30%, Pro 20%
    const devPay = (projectCost * selectedPkg.devPaymentPercentage) / 100;
    setDevPayment(devPay);

    // Maintenance payment: 8% per person per month (Only for Pro)
    if (selectedPkg.maintenancePaymentPercentage) {
      const maintPerson = (projectCost * selectedPkg.maintenancePaymentPercentage) / 100;
      setMaintenancePerPerson(maintPerson);
      setTotalMonthlyMaintenance(maintPerson * teamSize);
    } else {
      setMaintenancePerPerson(0);
      setTotalMonthlyMaintenance(0);
    }
  }, [projectCost, selectedPackageId, teamSize, selectedPkg]);

  const formatCurrency = (val: number) => {
    return 'LKR ' + new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <motion.section 
      className="w-full max-w-6xl mx-auto px-4 py-8 bg-slate-950/60 border border-slate-800 rounded-3xl relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      id="pricing-calculator"
    >
      {/* Visual background accents */}
      <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 -z-10 ${
        isGold ? 'bg-amber-400' : 'bg-cyan-400'
      }`} />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-10 -z-10 bg-indigo-500" />

      {/* Calculator Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className={`p-2 rounded-xl border ${
          isGold ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
        }`}>
          <Calculator className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h3 className="text-xl font-display font-semibold text-white tracking-wide">
            Interactive Investment Estimator
          </h3>
          <p className="text-xs text-slate-400 font-mono">
            Calibrate budget & scope metrics for immediate estimates.
          </p>
        </div>
      </div>

      {/* Package Selection Toggles */}
      <div className="grid grid-cols-2 gap-3 mb-8 p-1 bg-slate-900/80 rounded-xl border border-slate-800">
        {packages.map(p => {
          const active = p.id === selectedPackageId;
          const pkgGold = p.colorTheme === 'gold';
          return (
            <button
              key={p.id}
              onClick={() => onChangePackage(p.id)}
              className={`py-3 px-4 rounded-lg font-mono text-xs font-semibold tracking-wider transition-all duration-300 uppercase ${
                active 
                  ? pkgGold
                    ? 'bg-amber-400 text-black shadow-md shadow-amber-400/15 font-bold'
                    : 'bg-cyan-400 text-black shadow-md shadow-cyan-400/15 font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        {/* Left Column: Cost and Team Controls */}
        <div className="md:col-span-6 space-y-6">
          {/* Slider 1: Estimated Project Cost */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono font-medium tracking-wider text-slate-300 flex items-center space-x-1.5">
                <Sliders className="w-3.5 h-3.5 text-slate-400" />
                <span>TOTAL PROJECT COST</span>
              </label>
              <span className={`text-lg font-mono font-bold ${isGold ? 'text-amber-400' : 'text-cyan-400'}`}>
                {formatCurrency(projectCost)}
              </span>
            </div>
            <input
              type="range"
              min="100000"
              max="20000000"
              step="100000"
              value={projectCost}
              onChange={(e) => onChangeProjectCost(Number(e.target.value))}
              className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-current ${
                isGold ? 'text-amber-400' : 'text-cyan-400'
              }`}
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>LKR 100k</span>
              <span>LKR 5M</span>
              <span>LKR 10M</span>
              <span>LKR 15M</span>
              <span>LKR 20M+</span>
            </div>
          </div>

          {/* Slider 2: Team Size (Only shown for Pro Package) */}
          <div className={`transition-all duration-300 space-y-3 ${
            selectedPackageId === 'pro' ? 'opacity-100 pointer-events-auto' : 'opacity-35 pointer-events-none'
          }`}>
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono font-medium tracking-wider text-slate-300 flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                <span>MAINTENANCE TEAM SIZE</span>
              </label>
              <span className="text-lg font-mono font-bold text-cyan-400">
                {teamSize} {teamSize === 1 ? 'Person' : 'People'}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={teamSize}
              onChange={(e) => onChangeTeamSize(Number(e.target.value))}
              disabled={selectedPackageId !== 'pro'}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer text-cyan-400 accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>1 Dev</span>
              <span>5 Devs</span>
              <span>10 Devs</span>
              <span>15 Devs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Calculations and Milestones Output */}
        <div className={`md:col-span-6 p-5 sm:p-6 rounded-2xl border ${
          isGold ? 'bg-amber-950/10 border-amber-500/10' : 'bg-cyan-950/10 border-cyan-500/10'
        } flex flex-col justify-between`}>
          
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-slate-300 uppercase">
              ESTIMATED BILLING SCHEME
            </h4>

            {/* Dev Payment Line */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400 font-sans flex items-center space-x-1">
                <span>Development Payment ({selectedPkg.devPaymentPercentage}%)</span>
                <Info className="w-3 h-3 text-slate-500 cursor-help" title={`Initial commitment allocated upon contract design.`} />
              </span>
              <span className={`text-xl font-mono font-extrabold ${isGold ? 'text-amber-400' : 'text-cyan-400'}`}>
                {formatCurrency(devPayment)}
              </span>
            </div>

            {/* Maintenance Payment Line */}
            {selectedPackageId === 'pro' && (
              <div className="pt-2 border-t border-cyan-500/10 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400 font-sans">
                    Maintenance Rate (8% / person)
                  </span>
                  <span className="text-sm font-mono text-slate-300">
                    {formatCurrency(maintenancePerPerson)} <span className="text-[10px] text-slate-500">/ mo</span>
                  </span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-xs text-slate-300 font-sans">
                    Total Monthly Maintenance ({teamSize} {teamSize === 1 ? 'person' : 'people'})
                  </span>
                  <span className="text-lg font-mono text-cyan-400">
                    {formatCurrency(totalMonthlyMaintenance)} <span className="text-[10px] text-slate-500">/ mo</span>
                  </span>
                </div>
              </div>
            )}

            {/* Remaining Milestone Line */}
            <div className="pt-2 border-t border-slate-800 space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Resting Scope Payment ({100 - selectedPkg.devPaymentPercentage}%)</span>
                <span className="font-mono text-slate-300">{formatCurrency(projectCost - devPayment)}</span>
              </div>
              <p className="text-[10px] text-slate-500 italic">
                Distributed linearly across Milestone Approvals (Alpha, Beta, Final Launch).
              </p>
            </div>
          </div>

          {/* Visual Progress Bar Distribution */}
          <div className="mt-6 space-y-2">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Payment Milestone Bar</p>
            <div className="w-full h-3 bg-slate-900 rounded-full flex overflow-hidden border border-slate-800">
              <div 
                style={{ width: `${selectedPkg.devPaymentPercentage}%` }}
                className={`h-full ${isGold ? 'bg-amber-400' : 'bg-cyan-400'}`}
                title="Upfront Dev Payment"
              />
              <div 
                style={{ width: `${100 - selectedPkg.devPaymentPercentage}%` }}
                className="h-full bg-slate-700"
                title="Milestone Execution Payments"
              />
            </div>
            <div className="flex justify-between text-[9px] font-mono text-slate-400">
              <span className="flex items-center space-x-1">
                <span className={`w-1.5 h-1.5 rounded-full ${isGold ? 'bg-amber-400' : 'bg-cyan-400'}`} />
                <span>Upfront ({selectedPkg.devPaymentPercentage}%)</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                <span>Milestone deliveries ({100 - selectedPkg.devPaymentPercentage}%)</span>
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Integration highlight footer */}
      <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 flex items-start space-x-3">
        <ShieldCheck className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isGold ? 'text-amber-400 animate-pulse' : 'text-cyan-400 animate-pulse'}`} />
        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
          <strong>Corporate Assurance Notice:</strong> Contracts generated are backed fully by <span className="text-amber-400">FILMERA</span>&apos;s Creative Design team and executing development sprints are monitored through <span className="text-cyan-400">SMG</span>&apos;s Secure Sandbox. Changes in scope can be recalibrated post-agreement.
        </p>
      </div>
    </motion.section>
  );
}
