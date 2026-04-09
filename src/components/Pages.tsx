import React from 'react';
import { 
  ArrowRight, ShieldCheck, Lock, Network, Clock, AlertTriangle, Database, 
  RefreshCw, Zap, FileText, Award, Key, Server, Layers, Activity, 
  LayoutDashboard, LineChart, TrendingUp, Landmark, Coins, PieChart, 
  BarChart3, Settings, Blocks, Cpu, Smartphone, Users, Monitor, 
  MessageSquare, Globe, CreditCard, BookOpen, Printer, CheckCircle2, Mail 
} from 'lucide-react';
import { Reveal } from './Reveal';
import { 
  StaticBankHero, EcosystemHeroVector, CustodianHeroVector, DataSyncVector, OperationsFlowVector, 
  ShieldVaultVector, LiteHeroVector, LiteDashboardVector, TreasuryFlowVector, 
  ModulesHeroVector, MbsHeroVector, ComplianceVaultVector 
} from './Vectors';
import { StatsRibbon } from './Layout';
import { EcosystemSection, TestimonialsSection, ContactSection } from './Sections';

export const HomePage = ({ onNavigate, formStatus, handleFormSubmit }: any) => (
  <>
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
      <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)", backgroundSize: "60px 60px" }}></div>
      <div className="relative z-10 max-w-[90rem] mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12 w-full h-full">
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left z-20">
          <Reveal direction="down" delay={100}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Built for Banks. Trusted for Decades.</span>
            </div>
          </Reveal>
          <Reveal direction="up" delay={200} className="relative w-full max-w-2xl">
             <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tighter mb-2">Banking The</h1>
             <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 lg:gap-8 mb-10">
               <h1 className="text-5xl md:text-7xl font-black text-blue-600 leading-[1.1] tracking-tighter whitespace-nowrap">Right Way</h1>
               <svg className="w-16 h-16 md:w-20 md:h-20 text-slate-300 hidden sm:block transform rotate-[15deg] lg:rotate-[5deg] lg:-translate-y-4 transition-transform duration-300 hover:rotate-12" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10,50 Q 50,20 90,50" /><path d="M75,35 L90,50 L75,65" />
               </svg>
             </div>
          </Reveal>
          <Reveal direction="up" delay={300}>
            <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed font-light border-l-2 border-blue-600 pl-6">
              Powering the Digital Backbone of Modern Banking. Secure, scalable, and compliant Core Banking Solutions designed for Co-operative Banks and Financial Institutions.
            </p>
          </Reveal>
          <Reveal direction="up" delay={400}>
             <button onClick={() => { document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' }); }} className="bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1 px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-600/30">
                Explore The Architecture <ArrowRight className="w-5 h-5" />
              </button>
          </Reveal>
        </div>
        <div className="flex-1 w-full flex justify-center lg:justify-end">
           <Reveal direction="fade" delay={300} className="w-full"><EcosystemHeroVector /></Reveal>
        </div>
      </div>
    </section>
    <StatsRibbon />
    <section id="advantage" className="py-32 bg-white relative overflow-hidden border-b border-slate-200 perspective-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="right">
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Who We Are</h2>
              <h3 className="text-4xl font-bold text-slate-900 leading-tight mb-6">Built for Banks. Trusted for Decades.</h3>
              <p className="text-lg text-slate-600 leading-relaxed">LIST Software Pvt Ltd. has been at the forefront of the Indian banking technology revolution for over three decades, providing mission-critical solutions to the co-operative banking sector.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal direction="left" delay={200}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-slate-100 border-t-2 border-t-blue-500"><ShieldCheck className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Regulatory Compliance Ready</h4><p className="text-sm text-slate-600 leading-relaxed">Pre-configured with RBI mandates and statutory reporting requirements.</p></div>
                <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-slate-100 border-t-2 border-t-blue-500"><Lock className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Banking-Grade Security</h4><p className="text-sm text-slate-600 leading-relaxed">Hardened infrastructure with multi-layered defense mechanisms.</p></div>
                <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-slate-100 border-t-2 border-t-blue-500"><Network className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Scalable Architecture</h4><p className="text-sm text-slate-600 leading-relaxed">Grows with your institution, from small societies to large multi-state banks.</p></div>
                <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-slate-100 border-t-2 border-t-blue-500"><Clock className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Dedicated Support</h4><p className="text-sm text-slate-600 leading-relaxed">Local expertise and on-ground support teams ensuring 99.99% uptime.</p></div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
    <EcosystemSection onNavigate={onNavigate} />
    <section id="architecture" className="relative bg-white py-32 overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-24 text-center md:text-left">
          <Reveal direction="down">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">The Core Challenge</h2>
            <h3 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight tracking-tight">Decentralization is <br className="hidden md:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">a Compliance Risk.</span></h3>
          </Reveal>
        </div>
        <div className="relative w-full min-h-[600px] flex flex-col items-center">
          <div className="w-full md:w-2/3 self-start relative z-10 mb-16 md:mb-0 perspective-container">
            <Reveal direction="right" delay={100} className="bg-white p-8 md:p-12 rounded-[2rem] border border-red-100 shadow-[0_20px_60px_rgba(220,38,38,0.08)]">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2 relative h-48 preserve-3d iso-tilt">
                  <div className="absolute inset-0 bg-red-50 rounded-xl animate-pulse"></div>
                  <div className="absolute top-4 left-4 w-12 h-12 bg-red-100 border border-red-200 rounded-lg flex items-center justify-center transform translate-z-[20px]"><AlertTriangle className="w-6 h-6 text-red-500" /></div>
                  <div className="absolute bottom-8 right-8 w-16 h-16 bg-red-50 border border-red-200 rounded-lg flex items-center justify-center transform translate-z-[40px]"><Database className="w-8 h-8 text-red-500" /></div>
                  <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-orange-50 border border-orange-200 rounded flex items-center justify-center transform translate-z-[10px] -translate-x-1/2 -translate-y-1/2"><RefreshCw className="w-4 h-4 text-orange-500" /></div>
                </div>
                <div className="w-full md:w-1/2">
                  <h4 className="text-2xl font-bold text-slate-900 mb-3">Branch-Level Fragmentation</h4>
                  <p className="text-slate-600 leading-relaxed">Relying on branch-by-branch manual updates or external vendor support for rule changes inevitably leads to data discrepancies and delayed rollouts.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal direction="fade" delay={300} className="hidden md:block absolute top-40 left-1/2 w-1 h-64 bg-gradient-to-b from-red-200 via-blue-200 to-blue-600 z-0 -translate-x-1/2"></Reveal>
          <div className="w-full md:w-3/4 self-end relative z-20 md:-mt-24 perspective-container">
            <Reveal direction="left" delay={400} className="bg-blue-600 p-8 md:p-12 rounded-[2rem] shadow-xl text-white">
              <div className="flex flex-col-reverse md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2">
                  <div className="inline-flex px-3 py-1 bg-white/20 border border-white/30 rounded-full text-xs font-bold text-blue-50 uppercase tracking-widest mb-4">The LIST Solution</div>
                  <h4 className="text-3xl font-black text-white mb-4">Maximum Parameterization & Shadow Balance</h4>
                  <p className="text-blue-100 leading-relaxed mb-4"><strong>CUSTODIAN CBS</strong> is built differently. It brings complete control back to the Head Office, allowing authorized staff to configure rules centrally.</p>
                </div>
                <div className="w-full md:w-1/2 relative h-64 preserve-3d group cursor-pointer" onClick={() => onNavigate('custodian')}>
                  <div className="absolute inset-0 bg-blue-700/50 rounded-2xl iso-tilt"></div>
                  <div className="absolute inset-4 bg-blue-800/50 border border-blue-400 rounded-xl iso-tilt transform translate-z-[20px] group-hover:translate-z-[30px] transition-transform duration-500 flex flex-col items-center justify-center p-4">
                    <Lock className="w-6 h-6 text-blue-200 mb-2" /><span className="text-xs font-bold text-white uppercase tracking-widest text-center">Active Shadow Balance</span>
                  </div>
                  <div className="absolute inset-8 bg-white border border-blue-200 rounded-lg iso-tilt transform translate-z-[50px] group-hover:translate-z-[70px] transition-transform duration-500 flex flex-col items-center justify-center shadow-2xl">
                     <Database className="w-10 h-10 text-blue-600 mb-2" /><span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Central Core (Click to View)</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
    <section id="security" className="py-32 bg-slate-50 relative overflow-hidden border-b border-slate-200 perspective-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Security at the Core of Everything We Build</h2>
            <h3 className="text-4xl font-black text-slate-900 mb-6">Uncompromising Compliance.</h3>
            <p className="text-lg text-slate-600">Our systems undergo rigorous audits and stress tests to exceed industry standards.</p>
          </div>
        </Reveal>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="right" className="relative h-[400px] flex items-center justify-center preserve-3d group cursor-pointer"><ShieldVaultVector /></Reveal>
          <div className="grid sm:grid-cols-2 gap-6">
            <Reveal direction="left" delay={100}><div className="bg-white p-6 rounded-2xl h-full border border-slate-200 border-l-4 border-l-blue-600 shadow-sm"><Lock className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">End-to-End Encryption</h4><p className="text-sm text-slate-600">Banking-grade encryption protecting every transaction.</p></div></Reveal>
            <Reveal direction="left" delay={200}><div className="bg-white p-6 rounded-2xl h-full border border-slate-200 border-l-4 border-l-blue-600 shadow-sm"><FileText className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">RBI Compliant</h4><p className="text-sm text-slate-600">Automated regulatory reporting and internal audit frameworks.</p></div></Reveal>
            <Reveal direction="left" delay={300}><div className="bg-white p-6 rounded-2xl h-full border border-slate-200 border-l-4 border-l-blue-600 shadow-sm"><Award className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">ISO 27001 Certified</h4><p className="text-sm text-slate-600">Operating under the highest international security standards.</p></div></Reveal>
            <Reveal direction="left" delay={400}><div className="bg-white p-6 rounded-2xl h-full border border-slate-200 border-l-4 border-l-blue-600 shadow-sm"><Key className="w-8 h-8 text-blue-600 mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Multi-Factor Auth</h4><p className="text-sm text-slate-600">Strict Maker/Checker logic and biometric authentications.</p></div></Reveal>
          </div>
        </div>
      </div>
    </section>
    <TestimonialsSection />
    <ContactSection formStatus={formStatus} handleFormSubmit={handleFormSubmit} />
  </>
);

export const CustodianPage = ({ onNavigate, formStatus, handleFormSubmit }: any) => (
  <>
    <section className="relative pt-40 pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <Reveal direction="right">
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4"><Server className="w-3 h-3" /> Core Operations Platform</span>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">Complete Core Banking <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Operations Management.</span></h1>
            </Reveal>
            <Reveal direction="right" delay={100}><p className="text-xl text-slate-600 leading-relaxed border-l-2 border-blue-600 pl-6 max-w-lg">A unified platform designed to manage end-to-end banking operations with accuracy, control, and operational efficiency.</p></Reveal>
            <Reveal direction="right" delay={200} className="flex flex-col sm:flex-row gap-4"><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">Request Demo <ArrowRight className="w-4 h-4" /></button></Reveal>
          </div>
          <Reveal direction="left" delay={300} className="order-1 lg:order-2"><CustodianHeroVector /></Reveal>
        </div>
      </div>
    </section>
    <div className="relative z-20 max-w-6xl mx-auto px-4 -mt-12">
      <Reveal direction="up">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl flex flex-wrap justify-between gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="flex-1 flex flex-col items-center text-center"><ShieldCheck className="w-8 h-8 text-blue-600 mb-2 animate-pulse" /><span className="text-3xl font-black text-slate-900">100%</span><span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Data Integrity</span></div>
          <div className="flex-1 flex flex-col items-center text-center"><Layers className="w-8 h-8 text-blue-600 mb-2" /><span className="text-3xl font-black text-slate-900">Unified</span><span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Modules</span></div>
          <div className="flex-1 flex flex-col items-center text-center"><FileText className="w-8 h-8 text-blue-600 mb-2" /><span className="text-3xl font-black text-slate-900">Built-in</span><span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Compliance</span></div>
          <div className="flex-1 flex flex-col items-center text-center"><Activity className="w-8 h-8 text-blue-600 mb-2" /><span className="text-3xl font-black text-slate-900">Real-time</span><span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Reporting</span></div>
        </div>
      </Reveal>
    </div>
    <section className="py-32 bg-white relative z-10 text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up"><div className="text-center max-w-3xl mx-auto mb-20"><h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">What is CUSTODIAN?</h2><h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">The bridge between transactional data and operational excellence.</h3></div></Reveal>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
             <Reveal direction="right" delay={100} className="flex gap-6 group cursor-default"><div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors border border-blue-100"><LayoutDashboard className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Centralized Operations</h4><p className="text-slate-600 leading-relaxed">A single cockpit for managing all operational workflows. Monitor and configure entire networks effortlessly.</p></div></Reveal>
             <Reveal direction="right" delay={200} className="flex gap-6 group cursor-default"><div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors border border-blue-100"><Database className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Single Source of Truth</h4><p className="text-slate-600 leading-relaxed">Eliminate data silos with a unified database structure, ensuring branch-to-branch consistency.</p></div></Reveal>
             <Reveal direction="right" delay={300} className="flex gap-6 group cursor-default"><div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors border border-blue-100"><Network className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Seamless Integration</h4><p className="text-slate-600 leading-relaxed">Deeply connected with existing LIST modules and third-party systems for a frictionless ecosystem.</p></div></Reveal>
          </div>
          <Reveal direction="left" delay={400} className="relative w-full h-full min-h-[400px] flex items-center justify-center"><DataSyncVector /></Reveal>
        </div>
      </div>
    </section>
    <section className="py-24 bg-slate-50 border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up"><h2 className="text-4xl font-black text-slate-900 mb-6 text-center">Core Capabilities</h2></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          <Reveal direction="zoom" delay={100} className="md:col-span-2 md:row-span-1 rounded-3xl overflow-hidden shadow-sm group relative"><OperationsFlowVector /><div className="absolute top-6 left-6 text-slate-900 z-10 pointer-events-none"><h4 className="text-2xl font-bold mb-2">Centralized Operations Control</h4><p className="text-slate-600 text-sm max-w-sm">Monitor and manage all banking activities from a single Head Office dashboard.</p></div></Reveal>
          <Reveal direction="zoom" delay={200} className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-all flex flex-col justify-between"><Users className="w-12 h-12 text-blue-600 bg-blue-50 p-2 rounded-xl" /><div><h4 className="text-xl font-bold text-slate-900 mb-2">Account Management</h4><p className="text-slate-600 text-sm leading-relaxed">End-to-end lifecycle management of customer accounts.</p></div></Reveal>
          <Reveal direction="zoom" delay={300} className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-all flex flex-col justify-between"><CheckCircle2 className="w-12 h-12 text-blue-600 bg-blue-50 p-2 rounded-xl" /><div><h4 className="text-xl font-bold text-slate-900 mb-2">Accuracy & Validation</h4><p className="text-slate-600 text-sm leading-relaxed">Automated checks and balances to ensure zero-error processing.</p></div></Reveal>
          <Reveal direction="zoom" delay={400} className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-lg transition-all flex flex-col justify-between"><BarChart3 className="w-12 h-12 text-blue-600 bg-blue-50 p-2 rounded-xl" /><div><h4 className="text-xl font-bold text-slate-900 mb-2">Reporting & MIS</h4><p className="text-slate-600 text-sm leading-relaxed">Comprehensive management information system.</p></div></Reveal>
          <Reveal direction="zoom" delay={500} className="bg-blue-600 text-white rounded-3xl p-8 relative overflow-hidden group hover:bg-blue-700 transition-colors"><div className="absolute right-0 bottom-0 w-32 h-32 bg-white/20 rounded-full blur-[40px] group-hover:scale-150 transition-transform duration-700"></div><div className="relative z-10 flex flex-col h-full justify-between"><ShieldCheck className="w-12 h-12 text-white bg-blue-800/50 p-2 rounded-xl" /><div><h4 className="text-xl font-bold mb-2">Audit-Ready Architecture</h4><p className="text-blue-100 text-sm leading-relaxed">Every action is logged and timestamped natively.</p></div></div></Reveal>
        </div>
      </div>
    </section>
    <ContactSection formStatus={formStatus} handleFormSubmit={handleFormSubmit} />
  </>
);

export const LitePage = ({ onNavigate, formStatus, handleFormSubmit }: any) => (
  <>
    <section className="relative pt-40 pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <Reveal direction="right"><span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4"><LineChart className="w-3 h-3" /> Investment & Treasury Engine</span><h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">Smart Treasury. <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Smarter Decisions.</span></h1></Reveal>
            <Reveal direction="right" delay={100}><p className="text-xl text-slate-600 leading-relaxed border-l-2 border-blue-600 pl-6 max-w-lg">A modern investment and treasury engine that helps banks manage funds, investments, and portfolios with accuracy, compliance, and confidence.</p></Reveal>
            <Reveal direction="right" delay={200} className="flex flex-col sm:flex-row gap-4"><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">Request Demo <ArrowRight className="w-4 h-4" /></button></Reveal>
          </div>
          <Reveal direction="left" delay={300} className="order-1 lg:order-2"><LiteHeroVector /></Reveal>
        </div>
      </div>
    </section>
    <section className="py-32 bg-white relative z-10 text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up"><div className="text-center max-w-3xl mx-auto mb-20"><h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">What is LITE?</h2><h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Automate and optimize your investment lifecycles.</h3></div></Reveal>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal direction="right" delay={200} className="relative w-full h-full min-h-[400px] flex items-center justify-center"><LiteDashboardVector /></Reveal>
          <div className="space-y-8">
             <Reveal direction="left" delay={100} className="flex gap-6"><div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0"><Landmark className="w-7 h-7 text-blue-600" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Centralized Management</h4><p className="text-slate-600">Consolidate all investment and treasury operations into a single platform.</p></div></Reveal>
             <Reveal direction="left" delay={200} className="flex gap-6"><div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0"><LineChart className="w-7 h-7 text-blue-600" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Real-time Visibility</h4><p className="text-slate-600">Gain instant insights into funds, liquidity positions, and portfolio performance.</p></div></Reveal>
             <Reveal direction="left" delay={300} className="flex gap-6"><div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0"><Network className="w-7 h-7 text-blue-600" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Seamless Integration</h4><p className="text-slate-600">Fully compatible with CUSTODIAN core banking.</p></div></Reveal>
          </div>
        </div>
      </div>
    </section>
    <section className="py-24 bg-slate-50 border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up"><h2 className="text-4xl font-black text-slate-900 mb-16 text-center">Core Capabilities</h2></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          <Reveal direction="zoom" delay={100} className="md:col-span-2 bg-blue-600 text-white rounded-3xl p-8 relative overflow-hidden"><div className="relative z-10 flex flex-col h-full justify-between"><PieChart className="w-10 h-10 text-blue-200 bg-white/20 p-2 rounded-xl" /><div><h4 className="text-2xl font-bold mb-2">Investment Portfolio Management</h4><p className="text-blue-100 text-sm md:text-base max-w-md">Track and manage diverse investment instruments with detailed performance metrics and MTM tracking.</p></div></div></Reveal>
          <Reveal direction="zoom" delay={200} className="md:col-span-1 md:row-span-2 rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-white relative"><div className="absolute top-6 left-6 text-slate-900 z-10 pointer-events-none"><h4 className="text-xl font-bold mb-2">Treasury Operations</h4><p className="text-slate-500 text-xs max-w-[200px]">Streamline fund movements and liquidity tracking.</p></div><div className="absolute inset-0 pt-24"><TreasuryFlowVector /></div></Reveal>
          <Reveal direction="zoom" delay={300} className="bg-white border border-slate-200 rounded-3xl p-8"><BarChart3 className="w-10 h-10 text-blue-600 bg-blue-50 p-2 rounded-xl mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Real-Time Insights</h4><p className="text-slate-600 text-xs">Dynamic dashboards providing a 360-degree view.</p></Reveal>
          <Reveal direction="zoom" delay={400} className="bg-white border border-slate-200 rounded-3xl p-8"><Activity className="w-10 h-10 text-blue-600 bg-blue-50 p-2 rounded-xl mb-4" /><h4 className="text-lg font-bold text-slate-900 mb-2">Automated Calculations</h4><p className="text-slate-600 text-xs">End-of-day calculations and interest accruals.</p></Reveal>
          <Reveal direction="zoom" delay={500} className="md:col-span-3 bg-white border border-slate-200 shadow-md rounded-3xl p-8 relative overflow-hidden"><div className="relative z-10 flex flex-col md:flex-row items-center gap-8 h-full"><ShieldCheck className="w-16 h-16 text-blue-600 bg-blue-50 p-3 rounded-2xl flex-shrink-0" /><div><h4 className="text-2xl font-bold text-slate-900 mb-2">Compliance & Regulatory Alignment</h4><p className="text-slate-600 text-sm max-w-3xl">Automated checks against RBI and statutory norms to ensure perpetual compliance.</p></div></div></Reveal>
        </div>
      </div>
    </section>
    <ContactSection formStatus={formStatus} handleFormSubmit={handleFormSubmit} />
  </>
);

export const ModulesPage = ({ onNavigate, formStatus, handleFormSubmit }: any) => (
  <>
    <section className="relative pt-40 pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <Reveal direction="right"><span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4"><Blocks className="w-3 h-3" /> Add-On Modules</span><h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">Expand Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Core Capabilities.</span></h1></Reveal>
            <Reveal direction="right" delay={100}><p className="text-xl text-slate-600 leading-relaxed border-l-2 border-blue-600 pl-6 max-w-lg">A comprehensive suite of modular solutions designed to enhance, extend, and modernize your core banking ecosystem without disruption.</p></Reveal>
            <Reveal direction="right" delay={200} className="flex flex-col sm:flex-row gap-4"><button onClick={() => document.getElementById('ecosystem-modules')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">Explore Modules <ArrowRight className="w-4 h-4" /></button></Reveal>
          </div>
          <Reveal direction="left" delay={300} className="order-1 lg:order-2"><ModulesHeroVector /></Reveal>
        </div>
      </div>
    </section>
    <section className="py-32 bg-slate-50 relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <Reveal direction="right"><h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Built for Flexibility</h2><h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight mb-6">Designed for Growth.</h3><p className="text-lg text-slate-600 leading-relaxed max-w-lg">LIST’s modular architecture allows banks to activate only what they need, when they need it—without disrupting core operations. Our add-on ecosystem ensures your institution stays competitive, compliant, and customer-centric.</p></Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl flex items-start gap-6 border border-slate-200 border-l-4 border-l-blue-600 hover:shadow-md transition-shadow"><div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0"><Blocks className="w-6 h-6 text-blue-600" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Plug-and-Play Architecture</h4><p className="text-slate-600 leading-relaxed">Quickly deploy new features without extensive re-coding or downtime.</p></div></div>
              <div className="bg-white p-6 rounded-2xl flex items-start gap-6 border border-slate-200 border-l-4 border-l-blue-600 hover:shadow-md transition-shadow"><div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0"><Network className="w-6 h-6 text-blue-600" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Seamless Core Integration</h4><p className="text-slate-600 leading-relaxed">Every module is built to communicate natively with our CUSTODIAN core engine.</p></div></div>
              <div className="bg-white p-6 rounded-2xl flex items-start gap-6 border border-slate-200 border-l-4 border-l-blue-600 hover:shadow-md transition-shadow"><div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0"><TrendingUp className="w-6 h-6 text-blue-600" /></div><div><h4 className="text-xl font-bold text-slate-900 mb-2">Scalable & Future-Ready</h4><p className="text-slate-600 leading-relaxed">Start small and expand your capabilities as your customer base and regulatory needs grow.</p></div></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    <ContactSection formStatus={formStatus} handleFormSubmit={handleFormSubmit} />
  </>
);

export const MbsPage = ({ onNavigate, formStatus, handleFormSubmit }: any) => (
  <>
    <section className="relative pt-40 pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <Reveal direction="right"><span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4"><Smartphone className="w-3 h-3" /> Omnichannel Digital Banking</span><h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">Digital Channels for <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Connected Banking.</span></h1></Reveal>
            <Reveal direction="right" delay={100}><p className="text-xl text-slate-600 leading-relaxed border-l-2 border-blue-600 pl-6 max-w-lg">Deliver secure, consistent, and convenient banking experiences across web, mobile, and assisted digital platforms.</p></Reveal>
            <Reveal direction="right" delay={200} className="flex flex-col sm:flex-row gap-4"><button onClick={() => document.getElementById('channels')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">Explore Channels <ArrowRight className="w-4 h-4" /></button></Reveal>
          </div>
          <Reveal direction="left" delay={300} className="order-1 lg:order-2"><MbsHeroVector /></Reveal>
        </div>
      </div>
    </section>
    <section id="channels" className="py-32 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal direction="up"><div className="text-center max-w-3xl mx-auto mb-20"><h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">The Omnichannel Suite</h2><h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Our Digital Banking Channels.</h3></div></Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Smartphone, title: "Mobile Banking (Financial)", desc: "Full-service transactions on the go. Fund transfers, bill payments, and more." },
            { icon: Users, title: "Mobile Banking (Non-Financial)", desc: "Service requests, profile management, and account statements without branch visits." },
            { icon: Monitor, title: "Internet Banking", desc: "Robust desktop banking experience for retail and corporate customers." },
            { icon: MessageSquare, title: "WhatsApp Chatbot", desc: "Convenient banking through the world's most popular messaging platform." },
            { icon: BookOpen, title: "E-Passbook", desc: "Digital version of the physical passbook with real-time transaction updates." },
            { icon: MessageSquare, title: "SMS Mitra", desc: "Instant transaction alerts and inquiry services via SMS." },
            { icon: Mail, title: "Statement on Email", desc: "Automated delivery of periodic account statements directly to customer inboxes." },
            { icon: Printer, title: "Passbook Printing Kiosk", desc: "Self-service kiosks for instant passbook updates at bank premises." }
          ].map((channel, i) => (
             <Reveal key={i} direction="zoom" delay={i * 50}>
                <div className="bg-white border border-slate-200 p-6 rounded-3xl h-full flex flex-col group hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                   <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors"><channel.icon className="w-6 h-6 text-blue-600 group-hover:text-white" /></div>
                   <h4 className="text-lg font-bold text-slate-900 mb-2">{channel.title}</h4><p className="text-sm text-slate-600 leading-relaxed mt-auto">{channel.desc}</p>
                </div>
             </Reveal>
          ))}
        </div>
      </div>
    </section>
    <ContactSection formStatus={formStatus} handleFormSubmit={handleFormSubmit} />
  </>
);

export const LvfPage = ({ onNavigate, formStatus, handleFormSubmit }: any) => (
  <>
    <section className="relative pt-40 pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <Reveal direction="right">
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4"><ShieldCheck className="w-3 h-3" /> Validation Framework</span>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">LIST Validation <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Framework (LVF).</span></h1>
            </Reveal>
            <Reveal direction="right" delay={100}><p className="text-xl text-slate-600 leading-relaxed border-l-2 border-blue-600 pl-6 max-w-lg">A comprehensive solution designed for Cooperative Banks and Societies to streamline the validation process of POI and POA documents.</p></Reveal>
            <Reveal direction="right" delay={200} className="flex flex-col sm:flex-row gap-4"><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30">Request Demo <ArrowRight className="w-4 h-4" /></button></Reveal>
          </div>
          <Reveal direction="left" delay={300} className="order-1 lg:order-2"><ComplianceVaultVector /></Reveal>
        </div>
      </div>
    </section>
    <section className="py-32 bg-white relative z-10 text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up"><div className="text-center max-w-3xl mx-auto mb-20"><h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">What is LVF?</h2><h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Streamline, Secure, and Accelerate Document Validation.</h3></div></Reveal>
        <div className="grid lg:grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, title: "POI/POA Validation", desc: "Efficiently validate Proof of Identity and Proof of Address documents with automated checks." },
            { icon: Zap, title: "Improved Reliability", desc: "Reduce manual errors and improve the speed of validation procedures in day-to-day activities." },
            { icon: Lock, title: "Enhanced Security", desc: "Robust functionality ensures that sensitive document data is handled with the highest security standards." }
          ].map((feature, i) => (
             <Reveal key={i} direction="up" delay={i * 100}>
                <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl h-full group hover:bg-white hover:shadow-xl transition-all duration-500">
                   <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors"><feature.icon className="w-7 h-7 text-blue-600 group-hover:text-white" /></div>
                   <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                   <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
             </Reveal>
          ))}
        </div>
      </div>
    </section>
    <section className="py-24 bg-slate-50 border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up"><h2 className="text-4xl font-black text-slate-900 mb-16 text-center">Integration & Impact</h2></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal direction="right">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-900">Seamless Banking Integration</h3>
              <p className="text-lg text-slate-600 leading-relaxed">LVF is designed to be integrated directly into our banking services, providing a unified experience for bank staff and customers alike.</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 className="w-5 h-5 text-green-500" /> User-friendly interface for bank operators</li>
                <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 className="w-5 h-5 text-green-500" /> Real-time validation status updates</li>
                <li className="flex items-center gap-3 text-slate-700 font-medium"><CheckCircle2 className="w-5 h-5 text-green-500" /> Automated compliance audit trails</li>
              </ul>
            </div>
          </Reveal>
          <Reveal direction="left" delay={200}>
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16"></div>
              <h4 className="text-2xl font-bold text-slate-900 mb-6">Innovative Framework</h4>
              <p className="text-slate-600 leading-relaxed mb-8">This innovative framework offers robust functionality to facilitate efficient validation procedures, ensuring that Cooperative Banks and Societies can focus on their core mission while we handle the technical complexities of document verification.</p>
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <AlertTriangle className="w-6 h-6 text-blue-600" />
                <p className="text-sm text-blue-800 font-bold tracking-tight">Integrated into all LIST Banking Services</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    <ContactSection formStatus={formStatus} handleFormSubmit={handleFormSubmit} />
  </>
);
