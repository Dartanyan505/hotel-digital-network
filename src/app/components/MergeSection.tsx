import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export function MergeSection() {
  return (
    <section className="relative py-40 bg-zinc-950 flex flex-col items-center justify-center font-sans overflow-hidden">
      
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 flex justify-center">
        <svg className="w-full h-full max-w-4xl" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <path d="M 0 0 C 400 200, 400 400, 400 600" stroke="#10b981" strokeWidth="2" fill="none" strokeDasharray="4 4" />
          <path d="M 800 0 C 400 200, 400 400, 400 600" stroke="#10b981" strokeWidth="2" fill="none" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center flex flex-col items-center">
        
        <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-12 shadow-2xl">
          <ArrowDown className="w-8 h-8 text-emerald-500" />
        </div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-8"
        >
          Akışı kendi kanalınıza <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            çeviriyoruz.
          </span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-zinc-400 max-w-2xl font-medium leading-relaxed"
        >
          Doğru dijital pazarlama stratejileriyle, OTA'lara giden trafiği yakalıyor ve doğrudan kendi web sitenize yönlendiriyoruz. Kontrol artık sizde.
        </motion.p>
      </div>
    </section>
  );
}