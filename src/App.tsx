import React, { useState, useEffect } from 'react';
import { Phone, Mail, Copy, Check, ShieldCheck, Heart } from 'lucide-react';
import { PACKAGES } from './data';
import { PackageType } from './types';

// Import Components
import Header from './components/Header';
import PackageCard from './components/PackageCard';
import CostCalculator from './components/CostCalculator';
import InquiryForm from './components/InquiryForm';
import FAQSection from './components/FAQSection';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPackageId, setSelectedPackageId] = useState<PackageType>('standard');
  const [projectCost, setProjectCost] = useState<number>(4500000);
  const [teamSize, setTeamSize] = useState<number>(3);
  
  // Clipboard copied feedbacks
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectPackage = (id: PackageType) => {
    setSelectedPackageId(id);
  };

  const handleCreateInquiry = (formData: {
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
  }) => {
    console.log("Inquiry submitted:", formData);
  };

  const copyToClipboard = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const activePackage = PACKAGES.find(p => p.id === selectedPackageId)!;

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen text-slate-100 ambient-bg tech-grid select-none flex flex-col justify-between" id="applet-viewport">
      {/* Background neon light streaks representing the abstract design of the poster */}
      <div className="absolute top-[20%] left-0 w-full h-[500px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-[-10%] w-[120%] h-[2px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent rotate-12 blur-sm" />
        <div className="absolute bottom-12 right-[-10%] w-[120%] h-[2px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent -rotate-12 blur-sm" />
      </div>

      <div className="w-full flex-grow flex flex-col">
        {/* Dual Brand Header Component */}
        <Header />

        {/* Main Content Sections */}
        <main className="w-full max-w-[1500px] mx-auto px-4 py-8 space-y-16 flex-grow">
          
          {/* Packages Display Grid */}
          <section className="space-y-6" id="packages-comparison">
            <div className="text-center">
              <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase">
                Dual Solution Architectures
              </span>
              <h2 className="text-2xl font-display font-bold text-white tracking-wide uppercase mt-1">
                Development Packages
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
              {PACKAGES.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isSelected={selectedPackageId === pkg.id}
                  onSelect={() => handleSelectPackage(pkg.id)}
                />
              ))}
            </div>
          </section>

          {/* Interactive Calculator Section */}
          <CostCalculator
            packages={PACKAGES}
            selectedPackageId={selectedPackageId}
            onChangePackage={handleSelectPackage}
            projectCost={projectCost}
            onChangeProjectCost={setProjectCost}
            teamSize={teamSize}
            onChangeTeamSize={setTeamSize}
          />

          {/* Alignment & Service FAQ */}
          <FAQSection />

          {/* Interactive Form */}
          <section className="max-w-5xl mx-auto w-full" id="client-integration-portal">
            <InquiryForm
              selectedPackage={activePackage}
              projectCost={projectCost}
              teamSize={teamSize}
              onSubmit={handleCreateInquiry}
            />
          </section>

        </main>
      </div>

      {/* Footer Section replicating exactly the Contact Details and look of the Poster */}
      <footer className="relative w-full border-t border-slate-900 bg-black/80 py-12 px-4 mt-16 overflow-hidden z-10" id="showcase-footer">
        {/* Footer Glow Background */}
        <div className="absolute bottom-0 left-1/4 w-96 h-36 bg-gradient-to-t from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-36 bg-gradient-to-t from-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-between">
          {/* Copyright Branding with Logos */}
          <div className="text-center md:text-left flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <div className="flex items-center space-x-2">
              {/* Mini Filmera Logo */}
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-amber-500/20 bg-gradient-to-br from-[#030712] to-amber-950/45 flex items-center justify-center p-1 shadow-[0_0_15px_rgba(245,158,11,0.05)]">
                <img 
                  src="/src/assets/images/filmera.png" 
                  alt="Filmera Logo" 
                  className="w-10 h-10 object-contain pointer-events-none filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-slate-600 font-mono text-xs">✕</span>
              {/* Mini SMG Logo */}
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-cyan-500/20 bg-gradient-to-br from-[#030712] to-cyan-950/45 flex items-center justify-center p-1 shadow-[0_0_15px_rgba(6,182,212,0.05)]">
                <img 
                  src="/src/assets/images/smg.png" 
                  alt="SMG Logo" 
                  className="w-10 h-10 object-contain pointer-events-none filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="flex flex-col items-center sm:items-start justify-center">
              <div className="flex items-center space-x-1.5 justify-center sm:justify-start">
                <span className="text-amber-400 font-display font-bold tracking-widest text-sm">FILMERA</span>
                <span className="text-slate-600 font-mono text-xs">✕</span>
                <span className="text-cyan-400 font-display font-bold tracking-widest text-sm">SMG</span>
              </div>
              <p className="text-[9px] font-mono text-slate-500 tracking-wider uppercase mt-1">
                A COLLABORATION OF EXCELLENCE • EST. 2026
              </p>
            </div>
          </div>

          {/* Poster Contact Blocks */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:col-span-2 md:justify-end">
            
            {/* Phone Contact Block */}
            <div className="p-3 px-5 rounded-2xl bg-slate-950 border border-slate-900 flex items-center space-x-3 hover:border-amber-400/30 transition-colors w-full sm:w-auto">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex-grow">
                <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">TELEPHONE HOTLINE</p>
                <button 
                  onClick={() => copyToClipboard('+94 75 690 5056', 'phone')}
                  className="text-xs font-mono font-bold text-slate-200 hover:text-white transition-colors flex items-center space-x-1.5"
                >
                  <span>+94 75 690 5056</span>
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500 opacity-60 hover:opacity-100" />
                  )}
                </button>
              </div>
            </div>

            {/* Email Contact Block */}
            <div className="p-3 px-5 rounded-2xl bg-slate-950 border border-slate-900 flex items-center space-x-3 hover:border-cyan-400/30 transition-colors w-full sm:w-auto">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex-grow">
                <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">OFFICIAL CORRESPONDENCE</p>
                <button 
                  onClick={() => copyToClipboard('lagutharans@gmail.com', 'email')}
                  className="text-xs font-mono font-bold text-slate-200 hover:text-white transition-colors flex items-center space-x-1.5"
                >
                  <span>lagutharans@gmail.com</span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500 opacity-60 hover:opacity-100" />
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Humble Bottom Frame */}
        <div className="max-w-[1500px] mx-auto mt-8 pt-8 border-t border-slate-950 text-center text-[10px] text-slate-600 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <p className="font-sans flex items-center justify-center space-x-1">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span>Interactive Development Estimator Platform. Secure Sandbox Deployment.</span>
          </p>
          <p className="font-mono flex items-center justify-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 animate-pulse fill-rose-500" />
            <span>using React & Tailwind</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
