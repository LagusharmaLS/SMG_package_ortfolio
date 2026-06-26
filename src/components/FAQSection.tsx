import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How do Filmera and SMG divide the project workload?",
      answer: "Filmera commands the creative and visual directives: corporate design manuals, high-fidelity wireframes, UI/UX asset packaging, and media components. Once the blueprints are approved, SMG handles all rigid technology processes: front-end engineering, back-end microservices, API integrations, secure database schemes, and cloud container deployment."
    },
    {
      question: "What does the initial development payment percentage trigger?",
      answer: "The 30% (Standard) or 20% (Pro) development payment functions as a commitment trigger. It covers the discovery phase, high-fidelity UI design cycles by Filmera, and initial repository architecture setup by SMG. Subsequent payments are split into equal milestone segments linked to concrete project deliveries."
    },
    {
      question: "Who manages and bills the cloud server hosting?",
      answer: "Under the Standard Package, we hand over clean repositories and provision hosting environments directly onto your corporate cloud provider (AWS, GCP, or Azure). For Pro Package clients, SMG continuously manages, scales, and orchestrates your container deployments in our secure environments, which is billed as part of the continuous SLA."
    },
    {
      question: "Can I adjust the maintenance team size after launch?",
      answer: "Yes, the Pro Package offers continuous scalability. You can calibrate the size of your allocated maintenance engineering team (from 1 to 15 concurrent developers) as your traffic volumes and system scopes grow. Changes are pro-rated and reflected on your next monthly statement."
    }
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8" id="corporate-faq">
      <div className="text-center mb-8">
        <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider flex items-center justify-center space-x-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <span>Alignment & Service FAQ</span>
        </h3>
        <p className="text-xs font-mono text-slate-500 mt-1 uppercase tracking-widest">
          Transparent details regarding payment, hosting, and service-level agreements.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/40 hover:border-slate-700/80 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 py-4 text-left flex justify-between items-center space-x-4 cursor-pointer focus:outline-none"
              >
                <span className="text-sm font-medium text-slate-200 hover:text-white transition-colors font-sans">
                  {faq.question}
                </span>
                <span className={`p-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-400 border-amber-400/20' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed font-sans border-t border-slate-900/60 flex items-start space-x-2">
                      <ShieldCheck className="w-4 h-4 mt-0.5 text-cyan-400 flex-shrink-0" />
                      <span>{faq.answer}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
