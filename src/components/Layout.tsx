import React, { useState } from 'react';
import { 
  Menu, X, Lock, ArrowLeft, ArrowRight, CheckCircle2, Building, Users, ShieldCheck 
} from 'lucide-react';

export const SharedNavbar = ({ currentView, onNavigate }: { currentView: string, onNavigate: (view: string) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    if (currentView !== 'home') {
       onNavigate('home');
       setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
       document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto glass-panel rounded-full px-2 py-2 w-full max-w-6xl flex justify-between items-center">
          <div className="flex items-center gap-4 pl-4">
            {currentView !== 'home' && (
              <>
                <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors group">
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="text-xs font-bold uppercase tracking-widest hidden sm:block">Back</span>
                </button>
                <div className="h-6 w-px bg-slate-200 mx-2"></div>
              </>
            )}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-sm">
                <Lock className="w-4 h-4 text-white" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black text-slate-900 tracking-tight">LIST</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hidden sm:inline-block">Software Pvt Ltd</span>
              </div>
              {currentView !== 'home' && (
                <div className="hidden md:flex items-center gap-2 ml-2 pl-2 border-l border-slate-200">
                  <span className="text-sm font-bold text-slate-900 tracking-tight">
                    {currentView === 'custodian' && 'CUSTODIAN CBS'}
                    {currentView === 'lite' && 'LITE Treasury'}
                    {currentView === 'modules' && 'Add-On Modules'}
                    {currentView === 'mbs' && 'Digital Channels'}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6 px-4">
            <button onClick={() => scrollToSection('advantage')} className="text-xs font-bold text-slate-600 hover:text-blue-600 uppercase tracking-widest transition-colors">The LIST Advantage</button>
            <button onClick={() => scrollToSection('ecosystem')} className="text-xs font-bold text-slate-600 hover:text-blue-600 uppercase tracking-widest transition-colors">Ecosystem</button>
            <button onClick={() => scrollToSection('architecture')} className="text-xs font-bold text-slate-600 hover:text-blue-600 uppercase tracking-widest transition-colors">Architecture</button>
            <button onClick={() => scrollToSection('security')} className="text-xs font-bold text-slate-600 hover:text-blue-600 uppercase tracking-widest transition-colors">Security</button>
          </div>

          <button onClick={() => scrollToSection('contact')} className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm">
            Partner With Us
          </button>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden pr-4 text-slate-900">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {isMenuOpen && (
        <div className="fixed top-24 left-4 right-4 z-40 bg-white border border-slate-200 shadow-xl rounded-2xl p-6 flex flex-col gap-4 md:hidden">
          <button onClick={() => scrollToSection('advantage')} className="text-sm font-bold text-slate-900 uppercase tracking-widest p-2 border-b border-slate-100 text-left">The LIST Advantage</button>
          <button onClick={() => scrollToSection('ecosystem')} className="text-sm font-bold text-slate-900 uppercase tracking-widest p-2 border-b border-slate-100 text-left">Ecosystem</button>
          <button onClick={() => scrollToSection('architecture')} className="text-sm font-bold text-slate-900 uppercase tracking-widest p-2 border-b border-slate-100 text-left">Architecture</button>
          <button onClick={() => scrollToSection('security')} className="text-sm font-bold text-slate-900 uppercase tracking-widest p-2 border-b border-slate-100 text-left">Security</button>
          <button onClick={() => scrollToSection('contact')} className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-bold mt-2">Partner With Us</button>
        </div>
      )}
    </>
  );
};

export const StatsRibbon = () => (
  <div className="bg-blue-600 py-4 border-y border-blue-700 overflow-hidden relative z-20 shadow-md">
    <div className="custom-marquee whitespace-nowrap flex items-center">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center gap-16 px-8 flex-shrink-0">
          <span className="text-xl md:text-2xl font-black text-white uppercase tracking-widest flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-blue-200"/> 30+ Years Legacy</span>
          <span className="text-xl md:text-2xl font-black text-white uppercase tracking-widest flex items-center gap-3"><Building className="w-6 h-6 text-blue-200"/> 500+ Banks Supported</span>
          <span className="text-xl md:text-2xl font-black text-white uppercase tracking-widest flex items-center gap-3"><Users className="w-6 h-6 text-blue-200"/> 10M+ Active Users</span>
          <span className="text-xl md:text-2xl font-black text-white uppercase tracking-widest flex items-center gap-3"><ShieldCheck className="w-6 h-6 text-blue-200"/> 100% Compliance Score</span>
        </div>
      ))}
    </div>
  </div>
);

export const SharedFooter = ({ onNavigate }: { onNavigate: (view: string) => void }) => (
  <footer className="bg-slate-50 pt-20 pb-12 border-t border-slate-200 relative z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4">
          <h4 className="text-slate-900 font-bold mb-6 uppercase text-xs tracking-widest">Platform</h4>
          <ul className="space-y-3">
            <li><a onClick={() => onNavigate('custodian')} className="text-slate-600 hover:text-blue-600 transition-colors text-sm cursor-pointer">CUSTODIAN CBS</a></li>
            <li><a onClick={() => onNavigate('lite')} className="text-slate-600 hover:text-blue-600 transition-colors text-sm cursor-pointer">Investment (LITE)</a></li>
            <li><a onClick={() => onNavigate('modules')} className="text-slate-600 hover:text-blue-600 transition-colors text-sm cursor-pointer">Add-On Modules</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-slate-900 font-bold mb-6 uppercase text-xs tracking-widest">Modules & Channels</h4>
          <ul className="space-y-3">
            <li><a onClick={() => onNavigate('mbs')} className="text-slate-600 hover:text-blue-600 transition-colors text-sm cursor-pointer">Digital Channels (MBS)</a></li>
            <li><a onClick={() => onNavigate('modules')} className="text-slate-600 hover:text-blue-600 transition-colors text-sm cursor-pointer">Validation Framework (LVF)</a></li>
            <li><a onClick={() => onNavigate('modules')} className="text-slate-600 hover:text-blue-600 transition-colors text-sm cursor-pointer">SMSMitra 2.0</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-slate-900 font-bold mb-6 uppercase text-xs tracking-widest">Company</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">About Us</a></li>
            <li><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Careers</a></li>
            <li><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Partner Network</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-slate-900 font-bold mb-6 uppercase text-xs tracking-widest">Legal</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Privacy Policy</a></li>
            <li><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Terms of Service</a></li>
            <li><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Security & RBI Compliance</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-200">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"><Lock className="w-4 h-4 text-white" /></div>
          <span className="text-xl font-black text-slate-900 tracking-tight">LIST</span>
        </div>
        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">&copy; 2026 LIST Software Pvt Ltd. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
