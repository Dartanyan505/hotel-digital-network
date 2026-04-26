import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import {
  Search, Lock, CreditCard, Users, TrendingUp,
  BarChart3, PieChart, ShieldCheck, Sparkles, ChevronDown, Star
} from 'lucide-react';
import logoImg from '../../imports/logo10.png';

export function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create a long scroll container (350vh) to give the animations room to breathe
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  // --- Animation Timelines ---

  // Create a longer scroll container (400vh) so animations have room and the transition is seamless
  // Stage 1: Hero (Fades out and moves up smoothly between 0 and 0.15)
  const heroOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.15], [1, 0.95]);
  const heroY = useTransform(smoothProgress, [0, 0.15], [0, -100]);
  const heroTitleY = useTransform(smoothProgress, [0, 0.12], [0, -36]);
  const heroTitleBlur = useTransform(smoothProgress, [0, 0.12], ["blur(0px)", "blur(4px)"]);
  const heroBodyY = useTransform(smoothProgress, [0, 0.12], [0, -18]);
  const heroBodyBlur = useTransform(smoothProgress, [0, 0.12], ["blur(0px)", "blur(3px)"]);
  const heroPointerEvents = useTransform(smoothProgress, (v) => v > 0.05 ? "none" : "auto") as any;

  // Clean Background Overlay (fades out very smoothly between 0.05 and 0.20, revealing the split)
  const heroBgOpacity = useTransform(smoothProgress, [0.05, 0.20], [1, 0]);

  // Stage 2: Flow Diagram and Split Texts (Fade in 0.15 - 0.25, Fade out 0.45 - 0.55)
  const diagramOpacity = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const diagramY = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [60, 0, 0, -60]);

  const splitContentOpacity = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const splitContentY = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [80, 0, 0, -80]);
  const splitLeftX = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [-72, 0, 0, -28]);
  const splitRightX = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [72, 0, 0, 28]);
  const splitLeftBlur = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], ["blur(5px)", "blur(0px)", "blur(0px)", "blur(4px)"]);
  const splitRightBlur = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], ["blur(5px)", "blur(0px)", "blur(0px)", "blur(4px)"]);
  const splitPointerEvents = useTransform(smoothProgress, (v) => (v > 0.15 && v < 0.5) ? "auto" : "none") as any;

  // Stage 3: Merge Transition (0.5 - 0.65)
  // Background expands leftwards. Right side (blue) takes over 100% width. Left side (gray) disappears.
  const rightWidth = useTransform(smoothProgress, [0.5, 0.65], ["50%", "100%"]);
  const leftOpacity = useTransform(smoothProgress, [0.5, 0.6], [1, 0]);
  const leftX = useTransform(smoothProgress, [0.5, 0.65], ["0%", "-50%"]);

  // Merged "Success" Screen Content (Fades in 0.55 - 0.7)
  const mergeContentOpacity = useTransform(smoothProgress, [0.55, 0.7], [0, 1]);
  const mergeContentScale = useTransform(smoothProgress, [0.55, 0.7], [0.95, 1]);
  const mergeContentY = useTransform(smoothProgress, [0.55, 0.7], [60, 0]);
  const mergeHeadingY = useTransform(smoothProgress, [0.55, 0.7], [72, 0]);
  const mergeHeadingBlur = useTransform(smoothProgress, [0.55, 0.7], ["blur(6px)", "blur(0px)"]);
  const mergeBodyY = useTransform(smoothProgress, [0.58, 0.72], [34, 0]);
  const mergeBodyBlur = useTransform(smoothProgress, [0.58, 0.72], ["blur(4px)", "blur(0px)"]);
  const mergePointerEvents = useTransform(smoothProgress, (v) => (v > 0.6) ? "auto" : "none") as any;

  // Floating Elements (Staggered popups in the fully blue area: 0.65 - 0.85)
  const stat1Op = useTransform(smoothProgress, [0.65, 0.72], [0, 1]);
  const stat1Y = useTransform(smoothProgress, [0.65, 0.72], [30, 0]);
  
  const stat2Op = useTransform(smoothProgress, [0.69, 0.76], [0, 1]);
  const stat2Y = useTransform(smoothProgress, [0.69, 0.76], [30, 0]);

  const stat3Op = useTransform(smoothProgress, [0.73, 0.80], [0, 1]);
  const stat3Y = useTransform(smoothProgress, [0.73, 0.80], [30, 0]);

  const stat4Op = useTransform(smoothProgress, [0.77, 0.84], [0, 1]);
  const stat4Y = useTransform(smoothProgress, [0.77, 0.84], [30, 0]);

  // Stage 4: Outro (0.85 - 1.0)
  // Seamless fade to white background to connect to ProofSection naturally
  const rightBgColor = useTransform(smoothProgress, [0.85, 1], ["#eff6ff", "#fafafa"]);
  const rightGridOpacity = useTransform(smoothProgress, [0.85, 1], [0.05, 0]);
  const finalContainerY = useTransform(smoothProgress, [0.9, 1], [0, -50]);

  return (
    <div ref={containerRef} className="h-[400vh] relative bg-white font-sans">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Background Layers */}
        <motion.div style={{ y: finalContainerY }} className="absolute inset-0 flex pointer-events-none z-0">
          <motion.div 
            style={{ opacity: leftOpacity, x: leftX }}
            className="w-1/2 h-full bg-zinc-100 border-r border-zinc-200/60 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
          </motion.div>
          <motion.div 
            style={{ width: rightWidth, backgroundColor: rightBgColor }}
            className="absolute right-0 top-0 h-full relative overflow-hidden flex items-center justify-center"
          >
            <motion.div 
              style={{ opacity: rightGridOpacity }} 
              className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:4rem_4rem]" 
            />
            
            {/* Expanding radial glow behind the merge stage */}
            <motion.div 
              className="absolute w-[800px] h-[800px] bg-blue-400/10 rounded-full blur-[100px]"
              style={{ opacity: mergeContentOpacity }}
            />
          </motion.div>
        </motion.div>

        {/* Brand Header */}
        <header className="absolute top-0 left-0 w-full p-8 flex items-center justify-between z-50">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Hotel Digital Network Logo" className="h-10 w-auto object-contain" />
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <button className="text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors">Ana Sayfa</button>
            <button className="text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors">Hakkımızda</button>
            <button className="text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors">Çözümlerimiz</button>
            <button className="text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors">Blog</button>
            <button className="text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors">İletişim</button>
            <button className="rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800">
              Demo Talep Et
            </button>
          </nav>
        </header>

        {/* Hero Clean Background — covers split layers until hero fades nicely */}
        <motion.div
          className="absolute inset-0 z-30 bg-white pointer-events-none overflow-hidden"
          style={{ opacity: heroBgOpacity }}
        >
          {/* Subtle dual-tone grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-[0.5]" />
          {/* Radial fade so grid feathers off edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,white_75%)]" />
          {/* Soft blue accent glow bottom-right hinting at the blue journey */}
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-blue-300/20 rounded-full blur-[120px]" />
          {/* Soft red hint top-left (the OTA pain) */}
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-red-300/10 rounded-full blur-[120px]" />
        </motion.div>

        {/* Stage 1: Hero Overlay */}
        <motion.div
          className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center px-6 md:px-8"
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY, pointerEvents: heroPointerEvents }}
        >
          <motion.div
            className="mb-7 max-w-5xl"
            style={{ y: heroTitleY, filter: heroTitleBlur }}
          >
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1.05, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto whitespace-nowrap"
            >
              <h1 className="text-[2.75rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[5.5rem] leading-[1.02] font-bold text-zinc-950 tracking-[-0.035em]">
                Daha fazla rezervasyon.
              </h1>
            </motion.div>
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 1, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto whitespace-nowrap"
            >
              <span className="relative inline-block text-[2.75rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[5.5rem] leading-[1.02] font-bold tracking-[-0.035em] text-zinc-400">
                Daha az komisyon.
                <svg
                  className="absolute left-0 -bottom-2 w-full"
                  height="10"
                  viewBox="0 0 400 10"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M2 7 C 100 2, 300 2, 398 6"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 0, 1, 1] }}
                  transition={{
                    duration: 2.4,
                    delay: 1.0,
                    ease: [0.22, 1, 0.36, 1],
                    times: [0, 0.02, 0.03, 1],
                  }}
                />
                </svg>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="text-base md:text-xl text-zinc-600 leading-relaxed max-w-2xl mb-10 font-medium"
            style={{ y: heroBodyY, filter: heroBodyBlur }}
          >
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)', y: 16 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', y: 0 }}
              transition={{ duration: 0.85, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              Oteller için tasarlanmış entegre dijital pazarlama ağı. OTA bağımlılığını
            </motion.div>
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)', y: 16 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', y: 0 }}
              transition={{ duration: 0.85, delay: 1.82, ease: [0.22, 1, 0.36, 1] }}
            >
              azaltın, doğrudan rezervasyonları büyütün, misafir verisinin sahipliğini geri alın.
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-3 mb-14"
          >
            <button className="px-8 py-3.5 bg-zinc-900 text-white rounded-xl font-medium text-[15px] transition-all duration-300 hover:bg-zinc-800 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] active:scale-[0.98] cursor-pointer">
              Demo Talep Et
            </button>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Sistemi İnceleyin
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Stage 2 & 3: Central Anchor / Search Bar */}
        <motion.div 
          className="hidden md:flex absolute top-[110px] left-1/2 -translate-x-1/2 z-40 items-center justify-center"
          style={{ opacity: diagramOpacity, y: diagramY }}
        >
          {/* Subtle glow behind the search bar */}
          <div className="absolute inset-0 bg-blue-400/10 blur-2xl rounded-full scale-150" />
          
          <div className="relative bg-white/80 backdrop-blur-xl px-6 py-4 rounded-full border border-zinc-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center gap-4 w-[360px] group hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] hover:border-blue-200/50 transition-all duration-500">
            <Search className="w-5 h-5 text-zinc-400 group-hover:text-blue-500 transition-colors" />
            <div className="flex-1">
              <div className="text-[15px] font-medium text-zinc-500">Antalya otelleri...</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100/50">
              <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
            </div>
          </div>
        </motion.div>

        {/* Branching Paths (Circuit Style) */}
        <motion.div 
          className="hidden md:block absolute top-[166px] left-1/2 -translate-x-1/2 w-[800px] h-[200px] z-30 pointer-events-none"
          style={{ opacity: diagramOpacity, y: diagramY }}
        >
          {/* Central Split Node */}
          <div className="absolute top-[56px] left-[396px] w-2 h-2 rounded-full bg-zinc-300 ring-4 ring-white shadow-sm z-10" />

          <svg className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="redGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Left Circuit Path */}
            <path d="M 400 0 V 40 Q 400 60 380 60 H 220 Q 200 60 200 80 V 200" stroke="url(#redGrad)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <motion.path 
              d="M 400 0 V 40 Q 400 60 380 60 H 220 Q 200 60 200 80 V 200" 
              stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 6px rgba(239,68,68,0.6))' }}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", repeatDelay: 0.5 }}
            />

            {/* Right Circuit Path */}
            <path d="M 400 0 V 40 Q 400 60 420 60 H 580 Q 600 60 600 80 V 200" stroke="url(#blueGrad)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <motion.path 
              d="M 400 0 V 40 Q 400 60 420 60 H 580 Q 600 60 600 80 V 200" 
              stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(59,130,246,0.8))' }}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", repeatDelay: 0.5 }}
            />
          </svg>
        </motion.div>

        {/* Stage 2: Split Content (Fades out for Merge) */}
        <motion.div 
          className="absolute inset-0 z-30 flex flex-col md:flex-row pt-32 pb-16 px-8 max-w-[1440px] mx-auto"
          style={{ opacity: splitContentOpacity, y: splitContentY, pointerEvents: splitPointerEvents }}
        >
          {/* Left Side: OTA */}
          <motion.div
            className="w-full md:w-1/2 md:pr-12 pt-8 md:pt-32 flex flex-col"
            style={{ x: splitLeftX, filter: splitLeftBlur }}
          >
            <div className="mb-6 md:mb-10 text-center md:text-left">
              <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-red-600">
                <span className="h-px w-8 bg-red-300" />
                <span>OTA Yolu</span>
              </div>
              <h4 className="text-3xl font-bold text-zinc-900">Kayıp ve Bağımlılık</h4>
            </div>

            <div className="space-y-4">
              <div className="group flex items-start gap-5 p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-zinc-200/50 hover:bg-white hover:border-red-200 transition-all duration-500 shadow-sm hover:shadow-[0_8px_30px_rgba(239,68,68,0.1)] hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center shrink-0 border border-red-100/50 group-hover:scale-110 transition-transform duration-500">
                  <CreditCard className="w-5 h-5 text-red-600" />
                </div>
                <div className="pt-0.5">
                  <h5 className="font-bold text-zinc-900 text-[16px] mb-1">Yüksek Komisyon Oranları</h5>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">%15-25 arası kesintilerle azalan karlar.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-zinc-200/50 hover:bg-white hover:border-zinc-300 transition-all duration-500 shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center shrink-0 border border-red-100/50 group-hover:scale-110 transition-transform duration-500">
                  <Lock className="w-5 h-5 text-red-600" />
                </div>
                <div className="pt-0.5">
                  <h5 className="font-bold text-zinc-900 text-[16px] mb-1">Müşteri Verisi Kaybı</h5>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">Yeniden pazarlama için veri yoksunluğu.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-zinc-200/50 hover:bg-white hover:border-red-200 transition-all duration-500 shadow-sm hover:shadow-[0_8px_30px_rgba(239,68,68,0.1)] hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center shrink-0 border border-red-100/50 group-hover:scale-110 transition-transform duration-500">
                  <ShieldCheck className="w-5 h-5 text-red-600" />
                </div>
                <div className="pt-0.5">
                  <h5 className="font-bold text-zinc-900 text-[16px] mb-1">Marka Kontrol Kaybı</h5>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">Misafir yolculuğu OTA kuralları ve görünürlüğüyle şekillenir.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Direct */}
          <motion.div
            className="w-full md:w-1/2 md:pl-12 pt-12 md:pt-32 flex flex-col mt-auto md:mt-0"
            style={{ x: splitRightX, filter: splitRightBlur }}
          >
            <div className="mb-6 md:mb-10 text-center md:text-right">
              <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">
                <span>Direct Booking</span>
                <span className="h-px w-8 bg-blue-300" />
              </div>
              <h4 className="text-3xl font-bold text-zinc-900">Sürdürülebilir Büyüme</h4>
            </div>

            <div className="space-y-4">
              <div className="group flex items-start gap-5 p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-blue-100/50 hover:bg-white hover:border-blue-200 transition-all duration-500 shadow-sm hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] hover:-translate-y-1 md:flex-row-reverse">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shrink-0 border border-blue-200/50 group-hover:scale-110 transition-transform duration-500">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div className="pt-0.5 text-left md:text-right">
                  <h5 className="font-bold text-zinc-900 text-[16px] mb-1">Maksimum Kar Marjı</h5>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">%0 OTA komisyonu. Gelirin tamamı size kalır.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-blue-100/50 hover:bg-white hover:border-blue-200 transition-all duration-500 shadow-sm hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] hover:-translate-y-1 md:flex-row-reverse">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shrink-0 border border-blue-200/50 group-hover:scale-110 transition-transform duration-500">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div className="pt-0.5 text-left md:text-right">
                  <h5 className="font-bold text-zinc-900 text-[16px] mb-1">Tam Veri Sahipliği</h5>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">Sadakat programları ve remarketing imkanı.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-blue-100/50 hover:bg-white hover:border-blue-200 transition-all duration-500 shadow-sm hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] hover:-translate-y-1 md:flex-row-reverse">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shrink-0 border border-blue-200/50 group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                </div>
                <div className="pt-0.5 text-left md:text-right">
                  <h5 className="font-bold text-zinc-900 text-[16px] mb-1">Daha Güçlü Misafir Deneyimi</h5>
                  <p className="text-[14px] text-zinc-500 leading-relaxed">Teklifler, sadakat ve iletişim akışı doğrudan sizin markanızdan ilerler.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stage 3: Fully Merged / Success Content (Fades in, expands) */}
        <motion.div 
          className="absolute inset-0 z-40 flex flex-col items-center justify-center px-8"
          style={{ opacity: mergeContentOpacity, scale: mergeContentScale, y: mergeContentY, pointerEvents: mergePointerEvents }}
        >
          <div className="text-center z-10 max-w-3xl mx-auto pt-24">
            
            <div className="flex justify-center mb-8">
              <img src={logoImg} alt="Hotel Digital Network Logo" className="h-14 w-auto object-contain" />
            </div>
            <motion.h2
              className="text-5xl md:text-7xl font-bold text-blue-950 tracking-tight mb-6 leading-tight"
              style={{ y: mergeHeadingY, filter: mergeHeadingBlur }}
            >
              Kontrol Artık <br/> Sizde.
            </motion.h2>
            <motion.p
              className="text-xl text-blue-800/80 max-w-xl mx-auto"
              style={{ y: mergeBodyY, filter: mergeBodyBlur }}
            >
              Kendi markanız, kendi misafirleriniz, kendi kurallarınız. %100 doğrudan gelir ve misafir sadakati.
            </motion.p>
          </div>

          {/* Floating Micro-interactions / Stats */}
          <div className="absolute inset-0 max-w-[1200px] mx-auto pointer-events-none">
            {/* Stat 1: Top Left */}
            <motion.div 
              className="absolute top-[25%] left-[5%] md:left-[10%] bg-white p-4 rounded-2xl shadow-xl shadow-blue-900/5 border border-blue-100 flex items-center gap-4 bg-white/90 backdrop-blur"
              style={{ opacity: stat1Op, y: stat1Y }}
            >
              <div className="p-3 bg-blue-500 rounded-xl text-white shadow-inner">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-zinc-900">+124%</div>
                <div className="text-xs font-bold text-blue-600 uppercase">Doğrudan Ciro</div>
              </div>
            </motion.div>

            {/* Stat 2: Top Right */}
            <motion.div 
              className="absolute top-[30%] right-[5%] md:right-[10%] bg-zinc-950 p-4 rounded-2xl shadow-xl shadow-zinc-900/20 border border-zinc-800 flex items-center gap-4"
              style={{ opacity: stat2Op, y: stat2Y }}
            >
              <div className="p-3 bg-zinc-800 rounded-xl text-white">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">+5K</div>
                <div className="text-xs font-bold text-zinc-400 uppercase">Yeni Üye</div>
              </div>
            </motion.div>

            {/* Stat 3: Bottom Left */}
            <motion.div
              className="absolute bottom-[25%] left-[5%] md:left-[8%] bg-white p-4 rounded-2xl shadow-xl shadow-blue-900/5 border border-blue-100 flex items-center gap-4 bg-white/90 backdrop-blur"
              style={{ opacity: stat3Op, y: stat3Y }}
            >
              <div className="p-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-zinc-900">12x ROI</div>
                <div className="text-xs font-bold text-zinc-500 uppercase">Reklam Getirisi</div>
              </div>
            </motion.div>

            {/* Stat 4: Bottom Right */}
            <motion.div 
              className="absolute bottom-[16%] right-[5%] md:right-[15%] bg-white p-4 rounded-2xl shadow-xl shadow-blue-900/5 border border-blue-100 flex items-center gap-4 bg-white/90 backdrop-blur"
              style={{ opacity: stat4Op, y: stat4Y }}
            >
              <div className="p-3 bg-red-50 rounded-xl text-red-500 border border-red-100">
                <PieChart className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-zinc-900">%0</div>
                <div className="text-xs font-bold text-zinc-500 uppercase">OTA Komisyonu</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
