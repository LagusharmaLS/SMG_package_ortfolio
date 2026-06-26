import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Building, User, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { PackageDetail, PackageType } from '../types';

interface InquiryFormProps {
  selectedPackage: PackageDetail;
  projectCost: number;
  teamSize: number;
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
  }) => void;
}

export default function InquiryForm({
  selectedPackage,
  projectCost,
  teamSize,
  onSubmit
}: InquiryFormProps) {
  const isGold = selectedPackage.colorTheme === 'gold';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      setError('Name, Email, and Phone are required.');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    onSubmit(formData);
    setSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: ''
    });

    // Reset success message after 4 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 4500);
  };

  return (
    <motion.div 
      className="p-6 sm:p-8 bg-slate-950/40 border border-slate-800 rounded-2xl relative overflow-hidden h-full"
      id="inquiry-form-container"
    >
      <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider mb-2">
        Contact Us
      </h3>
      <p className="text-xs text-slate-400 mb-6">
        Compile your configuration. Direct responses are funneled to <span className="text-amber-400 font-mono">lagutharans@gmail.com</span>.
      </p>

      {success ? (
        <motion.div 
          className="flex flex-col items-center justify-center py-12 text-center space-y-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <h4 className="text-md font-semibold text-white">Inquiry Compiled Successfully</h4>
            <p className="text-xs text-slate-400 max-w-sm mt-1.5 leading-relaxed">
              Your development blueprint has been saved and is currently simulated as <strong className="text-cyan-400 font-mono">Under Review</strong> in your active dashboard history below.
            </p>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleFormSubmit} className="space-y-4" id="collaboration-form">
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Input 1: Client Name */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-semibold text-slate-400 tracking-widest uppercase">
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="eg. Charles Henderson"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors"
              />
            </div>
          </div>

          {/* Input 2: Client Company */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-semibold text-slate-400 tracking-widest uppercase">
              Company / Enterprise
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="eg. Apex Globals"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Input 3: Email */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-semibold text-slate-400 tracking-widest uppercase">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="eg. client@enterprise.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors"
                />
              </div>
            </div>

            {/* Input 4: Phone */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-semibold text-slate-400 tracking-widest uppercase">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="eg. +94 77 123 4567"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Input 5: Message */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-semibold text-slate-400 tracking-widest uppercase">
              Project Brief & Custom Requests
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              placeholder="Provide context regarding website features, applications platforms, or custom software goals."
              className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-400/50 transition-colors resize-none"
            />
          </div>

          {/* Interactive Summary in Button */}
          <button
            type="submit"
            className={`w-full py-3 px-5 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer ${
              isGold 
                ? 'bg-amber-400 text-black hover:bg-amber-300 shadow-md shadow-amber-400/15' 
                : 'bg-cyan-400 text-black hover:bg-cyan-300 shadow-md shadow-cyan-400/15'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>SUBMIT blueprint</span>
          </button>
        </form>
      )}
    </motion.div>
  );
}
