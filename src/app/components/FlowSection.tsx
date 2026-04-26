import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, MapPin, MousePointer2, CreditCard, Hotel, AlertCircle, CheckCircle2, UserCheck } from 'lucide-react';

export function FlowSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 42%', 'end 78%'],
  });

  const activeLineScaleY = useTransform(scrollYProgress, [0, 1], [0.02, 1]);
  const activeLineOpacity = useTransform(scrollYProgress, [0, 0.08, 1], [0.2, 1, 1]);

  return (
    <section className="py-32 bg-white border-b border-zinc-200 font-sans overflow-hidden relative">
      
      {/* Animated Subtle Grid Background */}
      <motion.div 
        animate={{ y: [0, 48, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: "linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)",
          backgroundSize: "3rem 3rem"
        }}
        className="absolute inset-0 opacity-30 -translate-y-12 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none" />
      
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <h3 className="text-4xl md:text-5xl font-bold text-zinc-950 tracking-[-0.02em] leading-[1.05]">Kayıp noktalarını <br/>kazanca dönüştürün.</h3>
        </motion.div>

        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          
          {/* Timeline Center Line */}
          <div className="absolute bottom-8 left-1/2 top-8 hidden w-px -translate-x-1/2 md:block">
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-200 via-zinc-200 to-zinc-300" />
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-blue-200 via-blue-400 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.28)]"
              style={{ scaleY: activeLineScaleY, opacity: activeLineOpacity }}
            />
          </div>

          <div className="space-y-24">
            
            {/* Step 1 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-5/12 text-right pr-12"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-zinc-100 rounded-xl mb-4 ml-auto shadow-sm group-hover:scale-110 group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                  <Search className="w-6 h-6 text-zinc-600" />
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Arama Aşaması</h4>
                <p className="text-zinc-600 text-sm">Misafir "Antalya tatil otelleri" veya direkt otelinizin adını arar.</p>
              </motion.div>
              
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.4, delay: 0.5, type: "spring" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-zinc-300 rounded-full z-10 hidden md:block transition-colors duration-300 group-hover:border-blue-500" 
              />
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-full md:w-5/12 pl-12"
              >
                <div className="bg-white border border-blue-500 rounded-xl p-4 shadow-lg shadow-blue-500/10 transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="text-xs font-bold text-blue-600 uppercase mb-1">Çözümümüz</div>
                  <div className="text-sm text-zinc-900 font-medium">Google Ads ve Brand Protect kampanyaları ile ilk sırada sizin siteniz yer alır.</div>
                </div>
              </motion.div>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-full md:w-5/12 pr-12 text-right"
              >
                <div className="bg-white border border-red-200 rounded-xl p-4 shadow-sm relative transition-transform duration-300 group-hover:-translate-y-1">
                   <div className="absolute -right-2 -top-2 animate-pulse">
                     <AlertCircle className="w-5 h-5 text-red-500 bg-white rounded-full" />
                   </div>
                  <div className="text-xs font-bold text-red-500 uppercase mb-1">Kritik Hata</div>
                  <div className="text-sm text-zinc-900 font-medium">Fiyat karşılaştırmasında OTA'lar daha ucuz görünürse misafir kaybedilir.</div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.4, delay: 0.7, type: "spring" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-zinc-300 rounded-full z-10 hidden md:block transition-colors duration-300 group-hover:border-red-400" 
              />
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-5/12 pl-12"
              >
                 <div className="inline-flex items-center justify-center w-12 h-12 bg-zinc-100 rounded-xl mb-4 shadow-sm group-hover:scale-110 group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                  <MapPin className="w-6 h-6 text-zinc-600" />
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Karar Aşaması (Metasearch)</h4>
                <p className="text-zinc-600 text-sm">Trivago, Tripadvisor, Google Hotels üzerinde fiyat karşılaştırması.</p>
              </motion.div>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-5/12 text-right pr-12"
              >
                 <div className="inline-flex items-center justify-center w-12 h-12 bg-zinc-100 rounded-xl mb-4 ml-auto shadow-sm group-hover:scale-110 group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                  <MousePointer2 className="w-6 h-6 text-zinc-600" />
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Yeniden Hedefleme</h4>
                <p className="text-zinc-600 text-sm">Sitenize giren ama rezervasyon yapmadan çıkan misafirler.</p>
              </motion.div>

              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.4, delay: 0.5, type: "spring" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-zinc-300 rounded-full z-10 hidden md:block transition-colors duration-300 group-hover:border-blue-500" 
              />
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-full md:w-5/12 pl-12"
              >
                 <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm relative transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="absolute -left-2 -top-2">
                     <CheckCircle2 className="w-5 h-5 text-blue-600 bg-white rounded-full" />
                   </div>
                  <div className="text-xs font-bold text-blue-700 uppercase mb-1">Stratejimiz</div>
                  <div className="text-sm text-blue-950 font-medium">Sosyal medya ve display ağlarda özel tekliflerle misafiri sitenize geri getiriyoruz.</div>
                </div>
              </motion.div>
            </div>

            {/* Step 4 */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-full md:w-5/12 pr-12 text-right"
              >
                 <div className="group relative bg-white rounded-2xl p-6 text-left border border-blue-100/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center border border-blue-100/50 group-hover:scale-110 transition-transform duration-300">
                      <UserCheck className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-zinc-900 font-bold text-lg">Size Ait Misafir</div>
                  </div>
                  <div className="relative text-sm text-zinc-500 leading-relaxed">
                    Rezervasyon doğrudan sisteminize düşer. Komisyon yok, veriler tamamen sizin kontrolünüzde.
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.4, delay: 0.7, type: "spring" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 border-4 border-blue-200 rounded-full z-10 hidden md:block shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
              />
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-5/12 pl-12"
              >
                 <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4 shadow-sm group-hover:scale-110 group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Başarılı Rezervasyon</h4>
                <p className="text-zinc-600 text-sm">Misafir doğrudan kendi booking motorunuz üzerinden işlemi tamamlar.</p>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
