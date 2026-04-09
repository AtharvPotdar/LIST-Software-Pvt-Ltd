import React from 'react';
import { 
  Database, Blocks, LineChart, ShieldCheck, Smartphone, Quote, Star, 
  ArrowRight, Building, Phone, Mail, Send, RefreshCw, CheckCircle2, 
  MessageSquare 
} from 'lucide-react';
import { Reveal } from './Reveal';
import { ShieldVaultVector } from './Vectors';

const productsData = [
  { 
    id: "custodian", icon: Database, title: "CUSTODIAN CBS", 
    subtitle: "Centralized Asset Control. Complete Transparency.", 
    desc: "A secure custodian solution designed to manage, monitor, and safeguard financial assets with accuracy. Features automated NPA provisioning, 'Shadow Balance' real-time security.",
    bentoSpan: "md:col-span-2 md:row-span-1"
  },
  { 
    id: "modules", icon: Blocks, title: "30+ Add-On Modules", 
    subtitle: "Extend Your Core", 
    desc: "Flexible, future-ready capabilities. Seamlessly integrate new modules like SMSMitra and Agency Banking as your requirements evolve.",
    bentoSpan: "md:col-span-2 md:row-span-1"
  },
  { 
    id: "lite", icon: LineChart, title: "Investment (LITE)", 
    subtitle: "Smart Treasury. Smarter Decisions.", 
    desc: "Manage investments with precision, compliance, and real-time insights. Advanced portfolio analytics, MTM loss tracking.",
    bentoSpan: "md:col-span-1 md:row-span-1" 
  },
  { 
    id: "lvf", icon: ShieldCheck, title: "Validation (LVF)", 
    subtitle: "Digital KYC API", 
    desc: "Transform manual KYC with instant POI/POA verification. Password-protected encrypted document downloads for privacy.",
    bentoSpan: "md:col-span-1 md:row-span-1" 
  },
  { 
    id: "mbs", icon: Smartphone, title: "Digital Channels", 
    subtitle: "Seamless Experience Across Channels", 
    desc: "Delivering a unified banking experience via Internet banking, mobile apps, and UPI integrations. Empower customers with secure P2P transfers.",
    bentoSpan: "md:col-span-1 md:row-span-1" 
  }
];

const testimonials = [
  {
    quote: "LIST's CUSTODIAN CBS completely transformed our operations. The Centralized Policy Administration eliminated branch-level discrepancies and ensured 100% RBI compliance from day one.",
    author: "IT Director", bank: "Saraswat Bank", initials: "SB"
  },
  {
    quote: "Integrating the LITE Treasury module was a game-changer. The automated Yield Curve Analysis and real-time MTM loss tracking brought unprecedented clarity to our enterprise treasury.",
    author: "Chief Financial Officer", bank: "Cosmos Bank", initials: "CB"
  },
  {
    quote: "The frictionless migration process is real. We upgraded our legacy core to LIST without a single minute of customer-facing downtime. Their Shadow Balance architecture is unmatched.",
    author: "Managing Director", bank: "TJSB Sahakari", initials: "TS"
  },
  {
    quote: "Having partnered with LIST since 1998, we've seen their technology evolve. Their dedication to security, maker/checker authentication, and continuous local support makes them the ultimate banking technology partner.",
    author: "Chairman", bank: "Sangli District Central Co-op", initials: "SD"
  }
];

export const EcosystemSection = ({ onNavigate }: { onNavigate: (view: string) => void }) => {
  const collageStyles: any = {
    custodian: { 
      span: "md:col-span-2 md:row-span-1 min-h-[300px]", 
      bg: "bg-blue-600 border-2 border-transparent hover:border-blue-400 shadow-lg hover:shadow-2xl hover:scale-[1.02] z-20", 
      text: "text-white", 
      sub: "text-blue-200" 
    },
    modules: { 
      span: "md:col-span-1 md:row-span-1 min-h-[300px]", 
      bg: "bg-white border-2 border-slate-200 hover:border-blue-600 shadow-sm hover:shadow-2xl hover:scale-[1.02] z-20", 
      text: "text-slate-900", 
      sub: "text-blue-600" 
    },
    lite: { 
      span: "md:col-span-1 md:row-span-1 min-h-[300px]", 
      bg: "bg-slate-50 border-2 border-slate-200 hover:border-blue-600 shadow-sm hover:shadow-2xl hover:scale-[1.02] z-10", 
      text: "text-slate-900", 
      sub: "text-blue-600" 
    },
    lvf: { 
      span: "md:col-span-1 md:row-span-1 min-h-[300px]", 
      bg: "bg-white border-2 border-slate-200 hover:border-blue-600 shadow-sm hover:shadow-2xl hover:scale-[1.02] z-10", 
      text: "text-slate-900", 
      sub: "text-blue-600" 
    },
    mbs: { 
      span: "md:col-span-1 md:row-span-1 min-h-[300px]", 
      bg: "bg-white border-2 border-slate-200 hover:border-blue-600 shadow-sm hover:shadow-2xl hover:scale-[1.02] z-10", 
      text: "text-slate-900", 
      sub: "text-blue-600" 
    }
  };

  return (
    <section id="ecosystem" className="py-32 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">A Complete Core Banking Ecosystem</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Modular solutions that evolve with you.</h3>
            <p className="text-xl text-slate-600">
              With the CUSTODIAN core securing your data, our specialized add-on modules extend your bank's capabilities to the last mile.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[auto]">
          {productsData.map((product, index) => {
            const style = collageStyles[product.id] || collageStyles.mbs; 
            const isClickable = ['custodian', 'lite', 'modules', 'mbs', 'lvf'].includes(product.id);

            return (
              <Reveal key={product.id} direction="zoom" delay={index * 50} className={`${style.span}`}>
                <div 
                  onClick={() => {
                    if (isClickable) onNavigate(product.id);
                  }} 
                  className={`relative h-full rounded-[2rem] p-8 md:p-10 flex flex-col justify-between overflow-hidden group transition-all duration-500 ${isClickable ? 'cursor-pointer' : 'cursor-default'} ${style.bg}`}
                >
                  {product.id === 'custodian' && (
                    <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-[40px] group-hover:scale-150 transition-transform duration-700"></div>
                  )}
                  
                  <div className={`absolute top-0 right-0 p-6 pointer-events-none transition-all duration-700 transform group-hover:scale-110 opacity-10 group-hover:opacity-20 ${product.id === 'custodian' ? 'text-white' : 'text-blue-600'}`}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M24 0 L24 8 M24 0 L16 0" />
                      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                      <path d="M13.5 10.5 L24 0" strokeDasharray="2 3" />
                      <path d="M0 24 L8 24 M0 24 L0 16" />
                    </svg>
                  </div>

                  <div className="relative z-10 flex items-start justify-between mb-12">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${product.id === 'custodian' ? 'bg-white/20 backdrop-blur-md text-white border border-white/20' : 'bg-blue-50 border border-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600'}`}>
                      <product.icon className="w-8 h-8" />
                    </div>
                    {isClickable && (
                       <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 ${product.id === 'custodian' ? 'border-white/30 text-white hover:bg-white hover:text-blue-600' : 'border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white'}`}>
                         <ArrowRight className="w-5 h-5 -rotate-45" />
                       </div>
                    )}
                  </div>
                  
                  <div className="relative z-10 mt-auto">
                    <h4 className={`text-xs font-bold uppercase tracking-widest mb-3 ${style.sub}`}>{product.subtitle}</h4>
                    <h3 className={`text-3xl font-black mb-4 tracking-tight ${style.text}`}>{product.title}</h3>
                    <p className={`text-sm leading-relaxed ${product.id === 'custodian' ? 'text-blue-100' : 'text-slate-600'}`}>{product.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection = () => (
  <section id="testimonials" className="py-32 bg-white relative overflow-hidden border-t border-slate-200 perspective-container">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-50 rounded-full blur-[120px] pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <Reveal direction="up">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Industry Validation</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">The Architects of Trust.</h3>
          <p className="text-xl text-slate-600">Hear from the decision-makers who rely on LIST Software Pvt Ltd. to secure their institutions, scale their operations, and ensure absolute compliance.</p>
        </div>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {testimonials.map((test, index) => (
          <Reveal key={index} direction={index % 2 === 0 ? "right" : "left"} delay={index * 150} className={`relative ${index % 2 !== 0 ? 'md:mt-16' : ''}`}>
            <div className="bg-white border border-slate-200 p-8 md:p-10 rounded-[2rem] relative group hover:border-blue-400 transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
               <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 group-hover:text-blue-50 transition-colors duration-500 transform group-hover:scale-110" />
               <div className="flex gap-1 mb-6">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}</div>
               <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-light mb-8 relative z-10 italic">"{test.quote}"</p>
               <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                 <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center font-bold text-blue-600 flex-shrink-0">{test.initials}</div>
                 <div>
                   <h5 className="text-slate-900 font-bold">{test.author}</h5>
                   <p className="text-sm text-blue-600 font-bold tracking-widest uppercase mt-1">{test.bank}</p>
                 </div>
               </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const ContactSection = ({ formStatus, handleFormSubmit }: { formStatus: string, handleFormSubmit: (e: React.FormEvent) => void }) => (
  <section id="contact" className="py-32 bg-slate-50 relative overflow-hidden z-40 -mt-10 rounded-t-[3rem] border-t border-slate-200 shadow-[0_-20px_50px_rgba(0,0,0,0.05)] perspective-container">
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-12">
          <Reveal direction="right">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Initiate Transformation</h2>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tight mb-6">Ready to secure your bank's future?</h3>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">Connect with our architectural experts to discuss how CUSTODIAN CBS and our regulatory add-ons can scale your cooperative operations safely.</p>
          </Reveal>
          <Reveal direction="right" delay={200}>
            <div className="space-y-6 relative">
              <div className="absolute right-0 top-0 w-24 h-24 preserve-3d iso-tilt hidden md:block animate-float-vertical opacity-80">
                 <div className="absolute inset-0 bg-blue-600 rounded-xl transform translate-z-[10px] flex items-center justify-center border border-blue-400 shadow-lg">
                    <MessageSquare className="w-8 h-8 text-white transform rotate-z-[45deg] rotate-x-[-60deg]" />
                 </div>
                 <div className="absolute inset-0 bg-blue-800 rounded-xl transform translate-z-[-10px] border border-blue-900"></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center flex-shrink-0"><Building className="w-5 h-5 text-blue-600" /></div>
                <div><h5 className="text-slate-900 font-bold mb-1">Visit Us</h5><p className="text-slate-500 text-sm">Rahul Complex. Opp. Tata Petrol Pump,<br/>Guest House Gandhi Nagar, Vishrambag,<br/>Sangli, Maharashtra - 416415</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center flex-shrink-0"><Phone className="w-5 h-5 text-blue-600" /></div>
                <div><h5 className="text-slate-900 font-bold mb-1">Call Us</h5><p className="text-slate-500 text-sm">+91 78754 40446<br/>+91 75203 99171</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center flex-shrink-0"><Mail className="w-5 h-5 text-blue-600" /></div>
                <div><h5 className="text-slate-900 font-bold mb-1">Email Us</h5><p className="text-slate-500 text-sm">bankingsales@listspl.co.in</p></div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" delay={200}>
          <div className="bg-white p-8 md:p-10 rounded-3xl relative preserve-3d shadow-xl border border-slate-200">
            {formStatus === 'success' ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6 border border-green-100">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Request Received</h4>
                <p className="text-slate-600">Our enterprise team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label><input required type="text" className="w-full form-input rounded-xl px-4 py-3" placeholder="John Doe" /></div>
                  <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Institution</label><input required type="text" className="w-full form-input rounded-xl px-4 py-3" placeholder="Bank Name" /></div>
                </div>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Official Email</label><input required type="email" className="w-full form-input rounded-xl px-4 py-3" placeholder="john@bank.com" /></div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inquiry Type</label>
                  <select className="w-full form-input rounded-xl px-4 py-3 appearance-none">
                    <option>Core Banking Upgrade (CUSTODIAN)</option>
                    <option>Regulatory Add-ons (LVF, CKYC)</option>
                    <option>Mobile/Digital Branchless Banking</option>
                    <option>General Partnership</option>
                  </select>
                </div>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Message Details</label><textarea required rows={4} className="w-full form-input rounded-xl px-4 py-3 resize-none" placeholder="Tell us about your operational requirements..."></textarea></div>
                <button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-md disabled:opacity-70">
                  {formStatus === 'submitting' ? <RefreshCw className="w-6 h-6 animate-spin" /> : <>Submit Request <Send className="w-5 h-5" /></>}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
