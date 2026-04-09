import React from 'react';
import { 
  Database, Server, Building, Smartphone, Shield, LineChart, 
  TrendingUp, Coins, Landmark, FileText, Layers, MessageSquare, 
  Monitor, Focus, ShieldCheck, Activity, Search, ShieldAlert, 
  Smartphone as MobileIcon, CreditCard
} from 'lucide-react';

export const EcosystemHeroVector = () => (
  <div className="relative w-full h-[600px] flex items-center justify-center pointer-events-none">
    {/* Center SVG (The Bank) */}
    <div className="w-full max-w-[750px] h-full relative z-10 transform scale-100 lg:scale-110 lg:translate-x-12 origin-center animate-float-vertical drop-shadow-[0_30px_60px_rgba(0,0,0,0.12)]">
      <svg viewBox="100 0 600 550" className="w-full h-full overflow-visible">
        <defs>
          <pattern id="dotPatternHero" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#cbd5e1" opacity="0.8"/>
          </pattern>
          <filter id="textShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1" />
            <feOffset dx="1" dy="1" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- BASE PLATFORM --- */}
        <polygon points="400,520 120,380 400,240 680,380" fill="url(#dotPatternHero)" />
        <polygon points="400,480 120,340 400,200 680,340" fill="#2563eb" />
        <polygon points="400,480 680,340 680,360 400,500" fill="#1d4ed8" />
        <polygon points="400,480 120,340 120,360 400,500" fill="#1e40af" />
        <polygon points="330,325 360,340 220,410 190,395" fill="#ffffff" />
        <polygon points="220,410 360,340 360,345 220,415" fill="#e2e8f0" />

        {/* --- CYAN TREES --- */}
        <g transform="translate(200, 270)">
           <ellipse cx="0" cy="42" rx="12" ry="6" fill="#1e3a8a" opacity="0.3" />
           <polygon points="-10,30 10,30 0,-10" fill="#22d3ee" />
           <polygon points="0,30 10,30 0,-10" fill="#06b6d4" opacity="0.6" />
           <rect x="-2" y="30" width="4" height="10" fill="#fb7185" />
           <rect x="0" y="30" width="2" height="10" fill="#e11d48" />
        </g>
        <g transform="translate(560, 280)">
           <ellipse cx="0" cy="42" rx="12" ry="6" fill="#1e3a8a" opacity="0.3" />
           <polygon points="-10,30 10,30 0,-10" fill="#22d3ee" />
           <polygon points="0,30 10,30 0,-10" fill="#06b6d4" opacity="0.6" />
           <rect x="-2" y="30" width="4" height="10" fill="#fb7185" />
           <rect x="0" y="30" width="2" height="10" fill="#e11d48" />
        </g>

        {/* --- MAIN BUILDING BLOCK --- */}
        {/* Right Side */}
        <polygon points="400,360 540,290 540,110 400,180" fill="#1e3a8a" />
        <polygon points="410,345 530,285 530,125 410,185" fill="#38bdf8" />
        <g stroke="#1e3a8a" strokeWidth="4">
           <line x1="410" y1="225" x2="530" y2="165" />
           <line x1="410" y1="265" x2="530" y2="205" />
           <line x1="410" y1="305" x2="530" y2="245" />
           <line x1="440" y1="170" x2="440" y2="330" />
           <line x1="470" y1="155" x2="470" y2="315" />
           <line x1="500" y1="140" x2="500" y2="300" />
        </g>
        {/* Left Side (Front) */}
        <polygon points="400,360 260,290 260,110 400,180" fill="#1d4ed8" />
        <polygon points="270,285 390,345 390,185 270,125" fill="#7dd3fc" />
        <g stroke="#1d4ed8" strokeWidth="4">
           <line x1="270" y1="165" x2="390" y2="225" />
           <line x1="270" y1="205" x2="390" y2="265" />
           <line x1="270" y1="245" x2="390" y2="305" />
           <line x1="300" y1="140" x2="300" y2="300" />
           <line x1="330" y1="155" x2="330" y2="315" />
           <line x1="360" y1="170" x2="360" y2="330" />
        </g>

        {/* "LIST" SIGN BOARD */}
        <polygon points="280,180 380,230 380,170 280,120" fill="#e11d48" />
        <polygon points="380,230 384,228 384,168 380,170" fill="#be123c" />
        <polygon points="280,180 380,230 384,228 284,178" fill="#fb7185" />
        
        <g transform="translate(330, 175) skewY(26.5) scale(0.9, 1)">
          <text x="0" y="0" fill="#ffffff" fontSize="26" fontWeight="900" textAnchor="middle" dominantBaseline="middle" style={{ letterSpacing: '1px', filter: 'url(#textShadow)' }}>LIST</text>
          <text x="0" y="22" fill="#ffffff" fontSize="7" fontWeight="600" textAnchor="middle" dominantBaseline="middle" opacity="0.9">People you can rely on..</text>
        </g>

        {/* --- ENTRANCE PORTICO --- */}
        <polygon points="320,360 360,340 360,300 320,320" fill="#0ea5e9" />
        <polygon points="260,330 320,360 320,320 260,290" fill="#38bdf8" />
        <polygon points="285,342 305,352 305,327 285,317" fill="#1e3a8a" />
        <polygon points="305,352 310,349 310,324 305,327" fill="#172554" />
        <polygon points="250,295 290,275 370,315 330,335" fill="#fb7185" />
        <polygon points="330,335 370,315 370,320 330,340" fill="#be123c" />
        <polygon points="250,295 330,335 330,340 250,300" fill="#e11d48" /> 

        {/* --- MAIN ROOF --- */}
        <polygon points="400,180 260,110 400,40 540,110" fill="#f8fafc" />
        <polygon points="255,112 400,185 400,175 260,105" fill="#e11d48" />
        <polygon points="400,185 545,112 540,105 400,175" fill="#be123c" />
        <polygon points="255,112 400,185 545,112 535,107 400,175 265,107" fill="#fb7185" />

        {/* --- ROOF DETAILS --- */}
        <g transform="translate(360, 110)">
           <polygon points="0,0 -15,-7.5 0,-15 15,-7.5" fill="#ffffff" />
           <polygon points="-15,-7.5 0,0 0,10 -15,2.5" fill="#e2e8f0" />
           <polygon points="0,0 15,-7.5 15,2.5 0,10" fill="#94a3b8" />
           <ellipse cx="-2" cy="-7" rx="6" ry="3" fill="#64748b" />
        </g>
        <g transform="translate(440, 80)">
           <polygon points="0,0 -15,-7.5 0,-15 15,-7.5" fill="#ffffff" />
           <polygon points="-15,-7.5 0,0 0,10 -15,2.5" fill="#e2e8f0" />
           <polygon points="0,0 15,-7.5 15,2.5 0,10" fill="#94a3b8" />
           <ellipse cx="-2" cy="-7" rx="6" ry="3" fill="#64748b" />
        </g>
        <g transform="translate(460, 130)">
           <polygon points="0,0 -20,-10 0,-20 20,-10" fill="#fb7185" />
           <polygon points="-20,-10 0,0 0,10 -20,0" fill="#e11d48" />
           <polygon points="0,0 20,-10 20,0 0,10" fill="#be123c" />
        </g>
      </svg>
    </div>
  </div>
);

export const StaticBankHero = () => (
  <div className="relative w-full h-[600px] flex items-center justify-center pointer-events-none">
    {/* Center SVG (The Bank) */}
    <div className="w-full max-w-[650px] h-full relative z-10 transform scale-110 lg:scale-125 lg:translate-x-12 origin-center animate-float-vertical drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
      <svg viewBox="100 0 600 550" className="w-full h-full">
        <defs>
          <pattern id="dotPattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#cbd5e1" opacity="0.8"/>
          </pattern>
        </defs>

        {/* --- BASE PLATFORM --- */}
        <polygon points="400,520 120,380 400,240 680,380" fill="url(#dotPattern)" />
        <polygon points="400,480 120,340 400,200 680,340" fill="#2563eb" />
        <polygon points="400,480 680,340 680,360 400,500" fill="#1d4ed8" />
        <polygon points="400,480 120,340 120,360 400,500" fill="#1e40af" />
        <polygon points="330,325 360,340 220,410 190,395" fill="#ffffff" />
        <polygon points="220,410 360,340 360,345 220,415" fill="#e2e8f0" />

        {/* --- CYAN TREES --- */}
        <g transform="translate(200, 270)">
           <ellipse cx="0" cy="42" rx="12" ry="6" fill="#1e3a8a" opacity="0.3" />
           <polygon points="-10,30 10,30 0,-10" fill="#22d3ee" />
           <polygon points="0,30 10,30 0,-10" fill="#06b6d4" opacity="0.6" />
           <rect x="-2" y="30" width="4" height="10" fill="#fb7185" />
           <rect x="0" y="30" width="2" height="10" fill="#e11d48" />
        </g>
        <g transform="translate(560, 280)">
           <ellipse cx="0" cy="42" rx="12" ry="6" fill="#1e3a8a" opacity="0.3" />
           <polygon points="-10,30 10,30 0,-10" fill="#22d3ee" />
           <polygon points="0,30 10,30 0,-10" fill="#06b6d4" opacity="0.6" />
           <rect x="-2" y="30" width="4" height="10" fill="#fb7185" />
           <rect x="0" y="30" width="2" height="10" fill="#e11d48" />
        </g>

        {/* --- MAIN BUILDING BLOCK --- */}
        <polygon points="400,360 540,290 540,110 400,180" fill="#1e3a8a" />
        <polygon points="410,345 530,285 530,125 410,185" fill="#38bdf8" />
        <g stroke="#1e3a8a" strokeWidth="4">
           <line x1="410" y1="225" x2="530" y2="165" />
           <line x1="410" y1="265" x2="530" y2="205" />
           <line x1="410" y1="305" x2="530" y2="245" />
           <line x1="440" y1="170" x2="440" y2="330" />
           <line x1="470" y1="155" x2="470" y2="315" />
           <line x1="500" y1="140" x2="500" y2="300" />
        </g>
        <polygon points="400,360 260,290 260,110 400,180" fill="#1d4ed8" />
        <polygon points="270,285 390,345 390,185 270,125" fill="#7dd3fc" />
        <g stroke="#1d4ed8" strokeWidth="4">
           <line x1="270" y1="165" x2="390" y2="225" />
           <line x1="270" y1="205" x2="390" y2="265" />
           <line x1="270" y1="245" x2="390" y2="305" />
           <line x1="300" y1="140" x2="300" y2="300" />
           <line x1="330" y1="155" x2="330" y2="315" />
           <line x1="360" y1="170" x2="360" y2="330" />
        </g>

        {/* "BANK" SIGN BOARD */}
        <polygon points="290,185 370,225 370,185 290,145" fill="#fb7185" />
        <polygon points="370,225 374,223 374,183 370,185" fill="#be123c" />
        <polygon points="290,185 370,225 374,223 294,183" fill="#e11d48" />
        <g transform="translate(330, 185) skewY(26.5) scale(0.9, 1)">
          <text x="0" y="0" fill="#ffffff" fontSize="24" fontWeight="900" textAnchor="middle" dominantBaseline="middle" style={{ letterSpacing: '1px' }}>BANK</text>
        </g>

        {/* --- ENTRANCE PORTICO --- */}
        <polygon points="320,360 360,340 360,300 320,320" fill="#0ea5e9" />
        <polygon points="260,330 320,360 320,320 260,290" fill="#38bdf8" />
        <polygon points="285,342 305,352 305,327 285,317" fill="#1e3a8a" />
        <polygon points="305,352 310,349 310,324 305,327" fill="#172554" />
        <polygon points="250,295 290,275 370,315 330,335" fill="#fb7185" />
        <polygon points="330,335 370,315 370,320 330,340" fill="#be123c" />
        <polygon points="250,295 330,335 330,340 250,300" fill="#e11d48" /> 

        {/* --- MAIN ROOF --- */}
        <polygon points="400,180 260,110 400,40 540,110" fill="#f8fafc" />
        <polygon points="255,112 400,185 400,175 260,105" fill="#e11d48" />
        <polygon points="400,185 545,112 540,105 400,175" fill="#be123c" />
        <polygon points="255,112 400,185 545,112 535,107 400,175 265,107" fill="#fb7185" />

        {/* --- ROOF DETAILS --- */}
        <g transform="translate(360, 110)">
           <polygon points="0,0 -15,-7.5 0,-15 15,-7.5" fill="#ffffff" />
           <polygon points="-15,-7.5 0,0 0,10 -15,2.5" fill="#e2e8f0" />
           <polygon points="0,0 15,-7.5 15,2.5 0,10" fill="#94a3b8" />
           <ellipse cx="-2" cy="-7" rx="6" ry="3" fill="#64748b" />
        </g>
        <g transform="translate(440, 80)">
           <polygon points="0,0 -15,-7.5 0,-15 15,-7.5" fill="#ffffff" />
           <polygon points="-15,-7.5 0,0 0,10 -15,2.5" fill="#e2e8f0" />
           <polygon points="0,0 15,-7.5 15,2.5 0,10" fill="#94a3b8" />
           <ellipse cx="-2" cy="-7" rx="6" ry="3" fill="#64748b" />
        </g>
        <g transform="translate(460, 130)">
           <polygon points="0,0 -20,-10 0,-20 20,-10" fill="#fb7185" />
           <polygon points="-20,-10 0,0 0,10 -20,0" fill="#e11d48" />
           <polygon points="0,0 20,-10 20,0 0,10" fill="#be123c" />
        </g>
      </svg>
    </div>
  </div>
);

export const CustodianHeroVector = () => (
  <div className="relative w-full h-[500px] flex items-center justify-center perspective-container">
    <div className="absolute w-[400px] h-[400px] bg-blue-100 blur-[100px] animate-pulse"></div>
    <div className="relative w-full h-full preserve-3d iso-tilt" style={{ animation: 'float-vertical 8s ease-in-out infinite' }}>
      {[0, 1, 2].map((layer) => (
        <div key={layer} className="absolute inset-10 border-2 border-blue-200 rounded-full animate-[spin-slow_20s_linear_infinite]" style={{ transform: `translateZ(${layer * 50 - 50}px)`, opacity: 1 - layer * 0.2 }}>
          <div className="absolute top-0 left-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)] -translate-x-1/2 -translate-y-1/2 transform rotate-x-90"></div>
          {layer === 1 && <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.6)] -translate-x-1/2 translate-y-1/2 transform rotate-x-90"></div>}
        </div>
      ))}
      <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-white/90 backdrop-blur-xl border border-slate-200 rounded-full transform -translate-x-1/2 -translate-y-1/2 translate-z-[80px] flex items-center justify-center shadow-2xl">
         <Server className="w-14 h-14 text-blue-600 animate-pulse transform rotate-x-[-60deg] rotate-z-[45deg]" />
      </div>
      <svg className="absolute inset-0 w-full h-full transform translate-z-[30px] overflow-visible pointer-events-none">
         <path d="M 50 250 L 250 250" stroke="#93c5fd" strokeWidth="2" className="animate-flow-path-fast" strokeDasharray="10 20" />
         <path d="M 450 250 L 650 250" stroke="#bfdbfe" strokeWidth="2" className="animate-flow-path-fast-reverse" strokeDasharray="10 20" />
      </svg>
    </div>
  </div>
);

export const DataSyncVector = () => (
  <div className="relative w-full max-w-[450px] aspect-square mx-auto flex items-center justify-center perspective-container">
    <div className="absolute inset-0 bg-blue-50 rounded-[3rem] blur-xl"></div>
    <div className="relative w-full h-full preserve-3d" style={{ transform: 'rotateX(50deg) rotateZ(-30deg)', animation: 'float-delayed 7s ease-in-out infinite' }}>
      <div className="absolute inset-4 border border-slate-200 rounded-3xl bg-white/60 backdrop-blur-sm shadow-xl" style={{ backgroundImage: "linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      <div className="absolute top-1/2 left-1/2 w-28 h-36 bg-gradient-to-br from-blue-500 to-blue-700 border border-blue-400 rounded-2xl transform -translate-x-1/2 -translate-y-1/2 translate-z-[60px] shadow-2xl flex items-center justify-center">
        <Database className="w-12 h-12 text-white transform rotate-x-[-50deg] rotate-z-[30deg]" />
      </div>
      <div className="absolute top-[15%] left-[15%] w-14 h-14 bg-white border border-slate-200 rounded-xl transform translate-z-[20px] flex items-center justify-center shadow-lg">
         <Building className="w-6 h-6 text-blue-600 transform rotate-x-[-50deg] rotate-z-[30deg]" />
      </div>
      <div className="absolute bottom-[15%] right-[15%] w-14 h-14 bg-white border border-slate-200 rounded-xl transform translate-z-[30px] flex items-center justify-center shadow-lg">
         <Smartphone className="w-6 h-6 text-blue-600 transform rotate-x-[-50deg] rotate-z-[30deg]" />
      </div>
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full transform translate-z-[10px] overflow-visible pointer-events-none">
        <path d="M 80 80 L 200 200" stroke="#93c5fd" strokeWidth="3" className="animate-flow-path-fast" strokeDasharray="10 20" />
        <path d="M 320 320 L 200 200" stroke="#93c5fd" strokeWidth="3" className="animate-flow-path-fast-reverse" strokeDasharray="10 20" />
      </svg>
    </div>
  </div>
);

export const OperationsFlowVector = () => (
  <div className="relative w-full h-full min-h-[300px] flex items-center justify-center perspective-container overflow-hidden rounded-3xl bg-slate-50 border border-slate-200">
    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#94a3b8 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
    <div className="relative w-full h-full preserve-3d" style={{ transform: 'rotateX(40deg) rotateZ(-20deg)', animation: 'float-delayed 6s ease-in-out infinite' }}>
       <div className="absolute top-1/3 left-0 right-0 h-4 bg-gradient-to-r from-transparent via-blue-200/50 to-transparent transform translate-z-[20px]"></div>
       <div className="absolute top-2/3 left-0 right-0 h-4 bg-gradient-to-r from-transparent via-blue-100/50 to-transparent transform translate-z-[40px]"></div>
       <div className="absolute top-1/3 left-0 w-16 h-12 bg-white border border-blue-200 rounded-lg flex items-center justify-center transform -translate-y-1/2 translate-z-[20px] shadow-sm animate-[flow-path_4s_linear_infinite]">
         <Database className="w-5 h-5 text-blue-500 transform rotate-x-[-40deg] rotate-z-[20px]" />
       </div>
       <div className="absolute top-1/2 left-1/2 w-24 h-48 bg-white/60 backdrop-blur-md border border-white rounded-xl transform -translate-x-1/2 -translate-y-1/2 translate-z-[30px] flex items-center justify-center shadow-xl">
          <Focus className="w-10 h-10 text-blue-500 animate-spin-slow transform rotate-x-[-40deg] rotate-z-[20px]" />
       </div>
    </div>
  </div>
);

export const ShieldVaultVector = () => (
  <div className="relative w-full h-[300px] flex items-center justify-center perspective-container">
    <div className="absolute w-[200px] h-[200px] bg-blue-100 blur-[60px] animate-pulse"></div>
    <div className="relative w-48 h-48 preserve-3d iso-tilt group-hover:rotate-x-[50deg] transition-transform duration-500">
      <div className="absolute inset-[-20px] rounded-full border-2 border-blue-200 border-dashed animate-[spin-slow_15s_linear_infinite] transform translate-z-[20px]"></div>
      <div className="absolute inset-0 bg-white border border-slate-200 rounded-2xl transform translate-z-[0px] shadow-xl"></div>
      <div className="absolute inset-4 bg-blue-50 border border-blue-100 rounded-xl transform translate-z-[30px] flex items-center justify-center shadow-inner">
        <Shield className="w-12 h-12 text-blue-600 transform rotate-z-[45deg] rotate-x-[-60deg] translate-z-[10px]" />
      </div>
      <div className="absolute -left-10 right-10 h-[2px] bg-blue-400 shadow-[0_0_15px_#60a5fa] z-50" style={{ animation: 'scanline 2s infinite linear' }}></div>
    </div>
  </div>
);

export const LiteHeroVector = () => (
  <div className="relative w-full h-[500px] flex items-center justify-center perspective-container">
    <div className="absolute w-[400px] h-[400px] bg-blue-50 blur-[100px] animate-pulse"></div>
    <div className="relative w-full h-full preserve-3d iso-tilt" style={{ animation: 'float-vertical 8s ease-in-out infinite' }}>
      <div className="absolute -inset-10 border border-blue-100 rounded-full" style={{ backgroundImage: "linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
      <div className="absolute inset-0 border border-blue-200 rounded-full animate-[spin-slow_20s_linear_infinite]"></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-24 bg-blue-100 border border-blue-200 rounded-t-lg transform -translate-x-1/2 -translate-y-1/2 translate-z-[24px]"></div>
      <div className="absolute top-1/2 left-1/2 w-12 h-40 bg-blue-400 border border-blue-300 rounded-t-lg transform -translate-x-1/2 -translate-y-1/2 translate-z-[40px]"></div>
      <div className="absolute top-1/2 left-3/4 w-12 h-56 bg-blue-600 border border-blue-500 rounded-t-lg transform -translate-x-1/2 -translate-y-1/2 translate-z-[56px] shadow-2xl">
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 -rotate-z-[45deg] rotate-x-[-60deg] bg-white text-blue-700 px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1 border border-slate-100">
          +12.5% <TrendingUp className="w-3 h-3" />
        </div>
      </div>
    </div>
  </div>
);

export const LiteDashboardVector = () => (
  <div className="relative w-full max-w-[450px] aspect-square mx-auto flex items-center justify-center perspective-container">
    <div className="absolute inset-0 bg-blue-50 rounded-[3rem] blur-xl"></div>
    <div className="relative w-full h-full preserve-3d" style={{ transform: 'rotateX(50deg) rotateZ(-30deg)', animation: 'float-delayed 7s ease-in-out infinite' }}>
      <div className="absolute inset-4 border border-slate-200 rounded-3xl bg-white/80 backdrop-blur-sm shadow-xl" style={{ backgroundImage: "linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      <div className="absolute top-1/2 left-1/2 w-32 h-40 bg-gradient-to-br from-blue-500 to-blue-700 border border-blue-400 rounded-2xl transform -translate-x-1/2 -translate-y-1/2 translate-z-[60px] shadow-2xl flex flex-col items-center justify-center">
        <LineChart className="w-12 h-12 text-white transform rotate-x-[-50deg] rotate-z-[30deg] mb-2" />
        <div className="w-16 h-2 bg-blue-200/50 rounded-full transform rotate-x-[-50deg] rotate-z-[30deg]"></div>
      </div>
      <div className="absolute top-[10%] left-[20%] w-16 h-16 bg-white border border-slate-100 rounded-xl transform translate-z-[30px] flex items-center justify-center shadow-lg">
         <TrendingUp className="w-8 h-8 text-green-500 transform rotate-x-[-50deg] rotate-z-[30deg]" />
      </div>
      <div className="absolute bottom-[20%] right-[15%] w-14 h-14 bg-white border border-slate-100 rounded-xl transform translate-z-[40px] flex items-center justify-center shadow-lg">
         <Coins className="w-6 h-6 text-blue-500 transform rotate-x-[-50deg] rotate-z-[30deg]" />
      </div>
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full transform translate-z-[15px] overflow-visible pointer-events-none">
        <path d="M 100 100 L 200 200" stroke="#93c5fd" strokeWidth="3" className="animate-flow-path-fast" strokeDasharray="10 20" />
        <path d="M 300 300 L 200 200" stroke="#93c5fd" strokeWidth="3" className="animate-flow-path-fast-reverse" strokeDasharray="10 20" />
      </svg>
    </div>
  </div>
);

export const TreasuryFlowVector = () => (
  <div className="relative w-full h-full min-h-[300px] flex items-center justify-center perspective-container overflow-hidden rounded-3xl bg-slate-50 border border-slate-200">
    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#94a3b8 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
    <div className="relative w-full h-full preserve-3d" style={{ transform: 'rotateX(40deg) rotateZ(-20deg)', animation: 'float-delayed 6s ease-in-out infinite' }}>
       <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-blue-100 border border-blue-200 rounded-full transform -translate-x-1/2 -translate-y-1/2 translate-z-[10px] flex items-center justify-center">
         <div className="w-24 h-24 bg-white border border-slate-200 rounded-full transform translate-z-[20px] flex items-center justify-center shadow-md">
           <Landmark className="w-10 h-10 text-blue-600 transform rotate-x-[-40deg] rotate-z-[20px]" />
         </div>
       </div>
       <div className="absolute top-1/4 left-1/4 w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 translate-z-[30px] animate-[flow-path_3s_linear_infinite] shadow-sm">
         <Coins className="w-5 h-5 text-blue-500 transform rotate-x-[-40deg] rotate-z-[20px]" />
       </div>
    </div>
  </div>
);

export const ComplianceVaultVector = () => (
  <div className="relative w-full h-[300px] flex items-center justify-center perspective-container">
    <div className="absolute w-[200px] h-[200px] bg-blue-50 blur-[60px] animate-pulse"></div>
    <div className="relative w-48 h-48 preserve-3d iso-tilt group-hover:rotate-x-[50deg] transition-transform duration-500">
      <div className="absolute inset-[-20px] rounded-full border-2 border-blue-200 border-dashed animate-[spin-slow_15s_linear_infinite] transform translate-z-[10px]"></div>
      <div className="absolute inset-0 bg-white border border-slate-200 rounded-2xl transform translate-z-[0px] shadow-xl"></div>
      <div className="absolute inset-4 bg-slate-50 border border-slate-100 rounded-xl transform translate-z-[20px] flex flex-col items-center justify-center shadow-inner">
        <FileText className="w-12 h-12 text-blue-500 transform rotate-z-[45deg] rotate-x-[-60deg] translate-z-[10px] mb-2" />
      </div>
      <div className="absolute -left-10 right-10 h-[3px] bg-green-400 shadow-[0_0_10px_#4ade80] z-50" style={{ animation: 'scanline 2.5s infinite linear' }}></div>
    </div>
  </div>
);

export const ModulesHeroVector = () => (
  <div className="relative w-full h-[500px] flex items-center justify-center perspective-container">
    <div className="absolute w-[400px] h-[400px] bg-blue-50 blur-[100px] animate-pulse"></div>
    <div className="relative w-full h-full preserve-3d iso-tilt" style={{ animation: 'float-vertical 8s ease-in-out infinite' }}>
      <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white border border-slate-200 rounded-[2rem] transform -translate-x-1/2 -translate-y-1/2 translate-z-[60px] flex items-center justify-center shadow-2xl">
         <Layers className="w-12 h-12 text-blue-600 animate-pulse transform rotate-x-[-60deg] rotate-z-[45deg]" />
      </div>
      <div className="absolute inset-0 preserve-3d animate-[spin-slow_25s_linear_infinite]">
         <div className="absolute top-[20%] left-[20%] w-16 h-16 bg-white border border-slate-100 rounded-xl transform translate-z-[40px] flex items-center justify-center shadow-lg"><ShieldCheck className="w-6 h-6 text-blue-500 transform rotate-x-[-60deg] rotate-z-[45deg]" /></div>
         <div className="absolute bottom-[20%] right-[20%] w-16 h-16 bg-white border border-slate-100 rounded-xl transform translate-z-[80px] flex items-center justify-center shadow-lg"><Smartphone className="w-6 h-6 text-blue-500 transform rotate-x-[-60deg] rotate-z-[45deg]" /></div>
         <div className="absolute top-[20%] right-[20%] w-16 h-16 bg-white border border-slate-100 rounded-xl transform translate-z-[20px] flex items-center justify-center shadow-lg"><LineChart className="w-6 h-6 text-blue-600 transform rotate-x-[-60deg] rotate-z-[45deg]" /></div>
      </div>
      <svg className="absolute inset-0 w-full h-full transform translate-z-[30px] overflow-visible pointer-events-none">
         <circle cx="50%" cy="50%" r="150" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="10 15" />
         <circle cx="50%" cy="50%" r="220" fill="none" stroke="#f1f5f9" strokeWidth="2" strokeDasharray="5 10" className="animate-[spin-slow_40s_linear_infinite_reverse]" style={{ transformOrigin: 'center' }} />
      </svg>
    </div>
  </div>
);

export const MbsHeroVector = () => (
  <div className="relative w-full h-[500px] flex items-center justify-center perspective-container">
    <div className="absolute w-[400px] h-[400px] bg-blue-50 blur-[100px] animate-pulse"></div>
    <div className="relative w-full h-full preserve-3d iso-tilt" style={{ animation: 'float-vertical 8s ease-in-out infinite' }}>
      <div className="absolute top-1/2 left-1/2 w-28 h-28 bg-white border border-slate-200 rounded-[2rem] transform -translate-x-1/2 -translate-y-1/2 translate-z-[20px] flex items-center justify-center shadow-2xl">
         <Database className="w-10 h-10 text-blue-600 transform rotate-x-[-60deg] rotate-z-[45deg]" />
      </div>
      <div className="absolute top-[20%] left-[20%] w-20 h-32 bg-slate-800 border-2 border-slate-700 rounded-2xl transform translate-z-[60px] flex flex-col p-2 shadow-xl">
        <div className="w-full h-2 bg-slate-700 rounded-full mb-2"></div>
        <div className="w-full h-full bg-slate-900 rounded-lg flex items-center justify-center">
          <Smartphone className="w-8 h-8 text-blue-400 transform rotate-x-[-60deg] rotate-z-[45deg]" />
        </div>
      </div>
      <div className="absolute bottom-[20%] right-[15%] w-32 h-24 bg-slate-100 border border-slate-300 rounded-xl transform translate-z-[50px] flex flex-col p-2 shadow-xl">
        <div className="w-full h-2 bg-slate-200 rounded-full mb-2 flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div><div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div><div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
        </div>
        <div className="w-full h-full bg-white rounded-md flex items-center justify-center border border-slate-200">
          <Monitor className="w-8 h-8 text-blue-500 transform rotate-x-[-60deg] rotate-z-[45deg]" />
        </div>
      </div>
      <div className="absolute top-[30%] right-[25%] w-16 h-16 bg-white border border-slate-200 rounded-full transform translate-z-[70px] flex items-center justify-center shadow-lg">
        <MessageSquare className="w-6 h-6 text-green-500 transform rotate-x-[-60deg] rotate-z-[45deg]" />
      </div>
      <svg className="absolute inset-0 w-full h-full transform translate-z-[10px] overflow-visible pointer-events-none">
         <path d="M 150 150 L 400 300" stroke="#93c5fd" strokeWidth="2" className="animate-flow-path-fast" strokeDasharray="5 15" />
         <path d="M 650 450 L 400 300" stroke="#93c5fd" strokeWidth="2" className="animate-flow-path-fast-reverse" strokeDasharray="5 15" />
         <path d="M 600 200 L 400 300" stroke="#86efac" strokeWidth="2" className="animate-flow-path-fast" strokeDasharray="5 15" />
      </svg>
      <div className="absolute -inset-10 border border-slate-200 rounded-full" style={{ backgroundImage: "linear-gradient(#f1f5f9 1px, transparent 1px), linear-gradient(90deg, #f1f5f9 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
    </div>
  </div>
);


