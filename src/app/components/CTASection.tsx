import { ArrowRight, Building2, Calendar, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import logoImg from '../../imports/logo10.png';

export function CTASection() {
  return (
    <section className="py-32 bg-zinc-950 text-white font-sans relative overflow-hidden">
      
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div 
          animate={{ backgroundPosition: ["0px 0px", "48px 48px"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ 
            backgroundImage: "linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)",
            backgroundSize: "3rem 3rem"
          }}
          className="absolute top-0 right-0 w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4" 
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[800px] h-[800px] bg-blue-500 rounded-full blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-[-0.035em] leading-[1.0] mb-8">
              Hazır mısınız?
            </h2>

            <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-xl mx-auto leading-relaxed">
              Otelinizin online gelirlerini maksimize edin, komisyon giderlerini sıfırlayın. Bugün bir demo randevusu alın.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="group relative w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_0_60px_-15px_rgba(37,99,235,0.7)] hover:-translate-y-1">
              <span className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Calendar className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Demo Randevusu Alın</span>
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-zinc-900/50 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1">
               <Phone className="w-5 h-5 text-zinc-400" />
               Bizi Arayın
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-24 pt-12 border-t border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-10 text-left"
          >
            <div className="flex flex-col gap-6">
              <img src={logoImg} alt="Hotel Digital Network Logo" className="h-8 w-auto object-contain brightness-0 invert origin-left" />
              <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
                Oteller için yeni nesil dijital büyüme ve direkt rezervasyon teknolojileri ajansı.
              </p>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-6 text-sm text-zinc-500">
              <div className="flex flex-wrap items-center gap-6">
                <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
                <a href="#" className="hover:text-white transition-colors">Kullanım Şartları</a>
                <a href="#" className="hover:text-white transition-colors">İletişim</a>
              </div>
              <div className="flex items-center gap-2">
                <span>© 2026 Hotel Digital Network. Tüm hakları saklıdır.</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}