import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Globe, Search, Building2, MousePointerClick } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen w-full bg-zinc-50 overflow-hidden font-sans border-b border-zinc-200">
      {/* Background Split & Grid */}
      <div className="absolute inset-0 pointer-events-none flex">
        <div className="w-1/2 h-full bg-zinc-100 border-r border-zinc-200/60 relative">
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
        </div>
        <div className="w-1/2 h-full bg-emerald-50/30 relative">
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05]" />
        </div>
      </div>

      {/* Brand Header */}
      <header className="absolute top-0 left-0 w-full p-8 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-zinc-950 flex items-center justify-center rounded-[4px]">
             <div className="w-3 h-3 bg-emerald-400 rounded-sm" />
          </div>
          <span className="text-zinc-950 font-bold tracking-tight uppercase text-sm">Hotel Digital Network</span>
        </div>
        <button className="px-5 py-2.5 bg-white border border-zinc-200 text-zinc-900 text-sm font-semibold rounded hover:bg-zinc-50 transition-colors shadow-sm">
          Demo Talep Et
        </button>
      </header>

      {/* Main Content & Diagram Area */}
      <div className="relative z-10 w-full h-screen flex flex-col md:flex-row items-center max-w-[1440px] mx-auto px-8 lg:px-16 pt-24">
        
        {/* Left Column: Typography */}
        <div className="w-full md:w-5/12 pr-12 z-20 mix-blend-multiply">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-zinc-200 rounded-full mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">Hotel Digital Network</span>
            </div>
            
            <h1 className="text-[4rem] leading-[1.05] font-bold text-zinc-950 tracking-[-0.03em] mb-8">
              Daha fazla rezervasyon.<br />
              <span className="text-zinc-400">Daha az komisyon.</span>
            </h1>
            
            <p className="text-lg text-zinc-600 leading-relaxed max-w-md mb-10 font-medium">
              Oteller için tasarlanmış entegre dijital pazarlama ağı. Doğrudan rezervasyonları artırın, OTA bağımlılığını en aza indirin.
            </p>
            
            <div className="flex items-center gap-4">
              <button className="px-8 py-4 bg-zinc-950 text-white rounded font-semibold flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-900/20">
                Demo Talep Et
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Flow Diagram */}
        <div className="w-full md:w-7/12 h-full relative flex items-center justify-center">
          <div className="w-full max-w-2xl relative h-[600px]">
            
            {/* Connection Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                d="M 120 150 C 120 250, 120 300, 120 450" 
                stroke="#ef4444" strokeWidth="2" fill="none" strokeDasharray="4 4" 
              />
              <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                d="M 120 150 C 350 150, 450 200, 450 450" 
                stroke="#10b981" strokeWidth="3" fill="none" 
              />
            </svg>

            {/* Nodes */}
            <div className="absolute inset-0 z-10 flex flex-col justify-between py-12">
              
              {/* Start Node: Google Search */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="self-start ml-16 relative"
              >
                <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-xl shadow-zinc-200/50 flex items-center gap-4 w-64 relative z-10">
                  <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100">
                    <Search className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400 font-medium mb-0.5">Başlangıç Noktası</div>
                    <div className="text-sm font-bold text-zinc-900">Misafir Araması</div>
                  </div>
                </div>
                {/* Decision Point Dot */}
                <div className="absolute -bottom-8 left-14 w-4 h-4 bg-white border-[3px] border-zinc-300 rounded-full" />
              </motion.div>

              {/* Split Paths */}
              <div className="flex justify-between w-full mt-24 px-8">
                
                {/* OTA Path Node */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="w-48 bg-white/80 backdrop-blur border border-red-100 p-4 rounded-xl shadow-sm relative group"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold rounded border border-red-100 uppercase tracking-wider">
                    OTA Platformu
                  </div>
                  <div className="flex flex-col items-center text-center mt-2">
                    <Globe className="w-6 h-6 text-zinc-400 mb-2 group-hover:text-red-500 transition-colors" />
                    <div className="text-sm font-bold text-zinc-700">Aracı Kurumlar</div>
                    <div className="text-xs text-red-500 font-medium mt-1">%15-25 Komisyon</div>
                  </div>
                </motion.div>

                {/* Direct Path Node */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="w-64 bg-white p-5 rounded-xl border-2 border-emerald-500 shadow-2xl shadow-emerald-500/20 relative ml-auto"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded uppercase tracking-wider shadow-sm">
                    Hotel Digital Network
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                      <MousePointerClick className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold text-zinc-900">Direct Booking</div>
                      <div className="text-xs text-emerald-600 font-bold mt-0.5 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> 0% Komisyon
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>

              {/* End Node: Hotel */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.6 }}
                className="self-center mt-20"
              >
                <div className="bg-zinc-950 p-5 rounded-xl shadow-2xl flex items-center gap-4 w-72">
                  <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400 font-medium mb-0.5">Varış Noktası</div>
                    <div className="text-base font-bold text-white">Otel Web Sitesi</div>
                    <div className="text-xs text-zinc-500 mt-1">Misafir sadakati & Tam kontrol</div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}