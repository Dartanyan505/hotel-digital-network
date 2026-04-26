import { motion } from 'motion/react';
import { Search, Map, RefreshCcw, Share2, ArrowUpRight, Hotel } from 'lucide-react';

export function SolutionsSection() {
  const solutions = [
    {
      id: 1,
      title: "Google Search & Brand Protect",
      description: "Otelinizin ismini arayan misafirlerin OTA'lara gitmesini engelliyoruz. Marka adınızda ilk sırayı garanti altına alıyoruz.",
      icon: <Search className="w-6 h-6 text-blue-500" />,
      mockup: (
        <div className="bg-white border border-zinc-200 rounded-lg p-4 shadow-sm w-full font-sans relative overflow-hidden h-36 flex flex-col gap-3">
          {/* Search bar */}
          <div className="flex items-center gap-2 px-3 py-2 bg-zinc-100 rounded border border-zinc-200">
            <Search className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-[11px] text-zinc-600 flex font-medium">
              <motion.span
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 0)"] }}
                transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 1] }}
              >
                Antalya Grand Hotel
              </motion.span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-0.5 h-3.5 bg-blue-500 ml-px"
              />
            </span>
          </div>
          {/* Search Results */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: [0, 0, 1, 1], y: [15, 15, 0, 0] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.6, 1] }}
            className="flex flex-col gap-1.5"
          >
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] font-bold text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded">Sponsorlu</span>
              <span className="text-[10px] text-zinc-500">· Kendi Web Siteniz</span>
            </div>
            <div className="text-sm font-bold text-blue-600 leading-tight">Grand Hotel | En İyi Fiyat Garantisi</div>
            <div className="text-[11px] text-zinc-600 line-clamp-2 leading-snug">Resmi web sitemizden yapacağınız rezervasyonlarda özel indirimler ve ayrıcalıklar sizi bekliyor.</div>
          </motion.div>
        </div>
      ),
      color: "bg-blue-50"
    },
    {
      id: 2,
      title: "Metasearch Entegrasyonu",
      description: "Tripadvisor, Trivago ve Google Hotels'de direkt web sitenizin fiyatını sergileyin, fiyat rekabetini kendi lehinize çevirin.",
      icon: <Map className="w-6 h-6 text-blue-500" />,
      mockup: (
        <div className="bg-white border border-zinc-200 rounded-lg shadow-sm w-full overflow-hidden font-sans h-36 flex flex-col relative">
          <div className="bg-zinc-50 px-4 py-2 border-b border-zinc-200 flex justify-between items-center text-xs z-20">
            <span className="font-bold text-zinc-700">Fiyatları Karşılaştır</span>
          </div>
          <div className="flex-1 relative z-10">
            {/* Our Hotel Highlight */}
            <motion.div 
              initial={{ opacity: 0, y: -20, backgroundColor: "#ffffff" }}
              animate={{ 
                opacity: [0, 0, 1, 1], 
                y: [-20, -20, 0, 0], 
                backgroundColor: ["#ffffff", "#ffffff", "#eff6ff", "#eff6ff"] 
              }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.4, 1] }}
              className="p-3 px-4 flex justify-between items-center absolute top-0 left-0 w-full z-10 border-b border-blue-100 shadow-sm"
            >
              <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Otel Web Sitesi
              </span>
              <span className="text-sm font-bold text-blue-600">₺2.450</span>
            </motion.div>
            
            {/* Other OTA Prices moving down */}
            <motion.div 
              animate={{ y: [0, 0, 44, 44] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.4, 1] }}
              className="absolute top-0 left-0 w-full divide-y divide-zinc-100"
            >
              <div className="p-3 px-4 flex justify-between items-center bg-white">
                <span className="text-xs text-zinc-500">Booking.com</span>
                <span className="text-xs font-semibold text-zinc-700">₺2.650</span>
              </div>
              <div className="p-3 px-4 flex justify-between items-center bg-white">
                <span className="text-xs text-zinc-500">Expedia</span>
                <span className="text-xs font-semibold text-zinc-700">₺2.700</span>
              </div>
            </motion.div>
          </div>
        </div>
      ),
      color: "bg-blue-50"
    },
    {
      id: 3,
      title: "Dinamik Yeniden Hedefleme",
      description: "Sitenize giren ancak rezervasyon yapmayan ziyaretçileri özel tekliflerle geri getirip dönüşüm oranını artırıyoruz.",
      icon: <RefreshCcw className="w-6 h-6 text-blue-600" />,
      mockup: (
        <div className="bg-white border border-zinc-200 rounded-lg shadow-sm w-full font-sans h-36 relative overflow-hidden bg-zinc-50">
          {/* Fake browser header */}
          <div className="h-6 bg-zinc-200/50 flex items-center px-2 gap-1.5 w-full absolute top-0 left-0 border-b border-zinc-200/50">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="ml-2 h-3.5 w-32 bg-white rounded text-[8px] px-2 text-zinc-400 flex items-center shadow-sm">grandhotel.com/booking</div>
          </div>
          
          {/* Main content fake */}
          <div className="mt-8 px-4 flex flex-col gap-2.5 opacity-30">
            <div className="w-16 h-16 bg-zinc-300 rounded" />
            <div className="w-32 h-2.5 bg-zinc-300 rounded" />
            <div className="w-20 h-2.5 bg-zinc-300 rounded" />
          </div>

          {/* Mouse Cursor */}
          <motion.div 
            initial={{ x: 80, y: 100 }}
            animate={{ x: [80, 80, 15, 15], y: [100, 100, 5, 5] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.2, 0.4, 1] }}
            className="absolute z-20"
            style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 1L14 8L9 9.5L12 14L10.5 15L7.5 10.5L3 14V1Z" fill="black" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </motion.div>

          {/* Popup Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [0.8, 0.8, 1, 1], opacity: [0, 0, 1, 1] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.5, 1], ease: "backOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 bg-white shadow-2xl rounded-xl p-3 border border-blue-100 z-10 flex flex-col items-center text-center"
          >
            <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center mb-2 shadow-inner">
              <RefreshCcw className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-[11px] font-bold text-zinc-900 mb-0.5">Ayrılmadan Önce!</div>
            <div className="text-[9px] text-zinc-500 mb-2.5">Bugün tamamlarsanız %10 indirim.</div>
            <div className="w-full py-1.5 bg-blue-600 text-white text-[9px] font-bold rounded">İndirimi Uygula</div>
          </motion.div>
        </div>
      ),
      color: "bg-blue-50"
    },
    {
      id: 4,
      title: "Sosyal Medya Reklamları",
      description: "Doğru hedef kitle analiziyle Instagram ve Facebook üzerinden potansiyel misafirlerinizi otelinizle buluşturuyoruz.",
      icon: <Share2 className="w-6 h-6 text-zinc-900" />,
      mockup: (
        <div className="bg-white border border-zinc-200 rounded-lg shadow-sm w-full max-w-[220px] mx-auto overflow-hidden font-sans h-48 relative flex flex-col bg-zinc-50">
          
          {/* Header */}
          <div className="h-10 bg-white border-b border-zinc-200 flex items-center justify-between px-3 z-20 shrink-0 shadow-[0_2px_4px_rgba(0,0,0,0.02)] relative">
            <div className="flex items-center gap-2">
               <div className="w-5 h-5 bg-gradient-to-tr from-orange-400 via-pink-500 to-purple-500 rounded-full p-[1.5px]">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <Hotel className="w-2.5 h-2.5 text-zinc-800" />
                  </div>
               </div>
               <span className="text-[10px] font-bold text-zinc-800 tracking-tight">Grand Hotel</span>
            </div>
            <div className="flex gap-0.5">
               <div className="w-1 h-1 bg-zinc-400 rounded-full"/>
               <div className="w-1 h-1 bg-zinc-400 rounded-full"/>
               <div className="w-1 h-1 bg-zinc-400 rounded-full"/>
            </div>
          </div>

          {/* Feed Container */}
          <div className="relative flex-1 overflow-hidden">
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [0, -180, -180, -360, -360, 0] }}
              transition={{ duration: 12, repeat: Infinity, times: [0, 0.15, 0.45, 0.6, 0.9, 1], ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full flex flex-col"
            >
              
              {/* Fake Post 1 */}
              <div className="w-full h-[180px] bg-white border-b border-zinc-200 flex flex-col shrink-0">
                <div className="w-full h-28 bg-zinc-100 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-zinc-200/50" />
                   <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center z-10">
                     <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                   </div>
                </div>
                <div className="p-3 flex flex-col gap-1.5 opacity-50">
                  <div className="flex gap-2">
                     <div className="w-3.5 h-3.5 rounded-full bg-zinc-200" />
                     <div className="w-3.5 h-3.5 rounded-full bg-zinc-200" />
                  </div>
                  <div className="w-3/4 h-2 bg-zinc-200 rounded" />
                </div>
              </div>

              {/* Real Ad Post (Our Highlight) */}
              <div className="w-full h-[180px] bg-white border-b border-zinc-200 flex flex-col shrink-0 relative">
                
                {/* Image Area */}
                <div className="w-full h-28 bg-blue-50 relative flex items-center justify-center overflow-hidden">
                   
                   {/* Gradient abstract background for the "hotel photo" */}
                   <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-200 to-emerald-200 opacity-60 mix-blend-multiply" />
                   
                   {/* Special offer tag */}
                   <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-blue-600 text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                      %20 İNDİRİM
                   </div>

                   <Hotel className="w-8 h-8 text-blue-900/40 relative z-10" />

                   {/* Heart Like Animation */}
                   <motion.div
                     initial={{ scale: 0, opacity: 0 }}
                     animate={{ scale: [0, 0, 1.4, 1.2, 1.2, 0], opacity: [0, 0, 1, 1, 1, 0] }}
                     transition={{ duration: 12, repeat: Infinity, times: [0, 0.15, 0.2, 0.25, 0.4, 0.45] }}
                     className="absolute z-20"
                   >
                     <svg width="36" height="36" viewBox="0 0 24 24" fill="#ef4444" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 4px 12px rgba(239,68,68,0.5))" }}>
                       <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                     </svg>
                   </motion.div>
                </div>

                {/* Post Footer Actions */}
                <div className="p-2 flex flex-col gap-1.5 bg-white relative z-10">
                   <div className="flex items-center justify-between">
                     <div className="flex gap-2">
                        {/* Red Heart Icon active state synced with large heart */}
                        <motion.div
                           animate={{ scale: [1, 1, 1.2, 1, 1, 1], color: ["#71717a", "#71717a", "#ef4444", "#ef4444", "#ef4444", "#71717a"] }}
                           transition={{ duration: 12, repeat: Infinity, times: [0, 0.15, 0.2, 0.25, 0.4, 0.45] }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
                             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                          </svg>
                        </motion.div>
                        <svg className="w-3.5 h-3.5 text-zinc-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
                        <svg className="w-3.5 h-3.5 text-zinc-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>
                     </div>
                     <div className="bg-blue-600 text-white text-[8px] font-bold px-2 py-0.5 rounded cursor-pointer">Rezervasyon Yap</div>
                   </div>
                   <div className="text-[9px] text-zinc-800 font-medium leading-tight">
                     <span className="font-bold">Grand Hotel</span> Hemen yerinizi ayırtın, yaz tatilinin keyfini çıkarın! ✨
                   </div>
                </div>

              </div>

              {/* Fake Post 3 */}
              <div className="w-full h-[180px] bg-white flex flex-col shrink-0">
                 <div className="w-full h-28 bg-zinc-100 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-zinc-200/30" />
                   <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center z-10">
                     <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                   </div>
                </div>
                <div className="p-3 flex flex-col gap-1.5 opacity-50">
                  <div className="flex gap-2">
                     <div className="w-3.5 h-3.5 rounded-full bg-zinc-200" />
                     <div className="w-3.5 h-3.5 rounded-full bg-zinc-200" />
                  </div>
                  <div className="w-3/4 h-2 bg-zinc-200 rounded" />
                </div>
              </div>

            </motion.div>
          </div>
          
          {/* Bottom Navigation Bar */}
          <div className="h-10 bg-white border-t border-zinc-200 flex items-center justify-around px-2 z-20 shrink-0 shadow-[0_-2px_4px_rgba(0,0,0,0.02)] relative">
             <svg className="w-4 h-4 text-zinc-800" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
             <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
             <div className="w-5 h-5 rounded-md border border-zinc-300 flex items-center justify-center">
                <svg className="w-3 h-3 text-zinc-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             </div>
             <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
             <div className="w-4 h-4 bg-zinc-200 rounded-full" />
          </div>

        </div>
      ),
      color: "bg-pink-50"
    }
  ];

  return (
    <section className="py-32 bg-zinc-50 font-sans border-b border-zinc-200 relative overflow-hidden">
      
      {/* Animated Subtle Background Blur */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
          y: [0, -50, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -30, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-emerald-400/5 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 relative z-10">
        
        <div className="mb-16 md:flex md:items-end md:justify-between">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            
            <h3 className="text-4xl md:text-5xl font-bold text-zinc-950 tracking-[-0.02em] leading-[1.05]">İhtiyacınız olan her şey<br/>tek bir sistemde.</h3>
          </motion.div>
          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-8 md:mt-0 flex items-center gap-2 text-zinc-950 font-bold hover:text-blue-600 transition-colors"
          >
            Tüm özellikleri gör <ArrowUpRight className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((item, index) => (
            <motion.div 
              key={item.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              className="bg-white border border-zinc-200 rounded-2xl p-8 lg:p-10 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-8 transform transition-transform duration-300 group-hover:scale-110`}>
                  {item.icon}
                </div>
                <h4 className="text-2xl font-bold text-zinc-900 mb-4">{item.title}</h4>
                <p className="text-zinc-600 leading-relaxed mb-10">
                  {item.description}
                </p>
              </div>
              
              <div className="relative bg-zinc-50/80 rounded-xl p-6 border border-zinc-200/60 shadow-[inset_0_2px_10px_rgba(255,255,255,1),inset_0_-2px_10px_rgba(0,0,0,0.02)] flex items-center justify-center min-h-[180px] overflow-hidden transition-all duration-500 group-hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)] group">
                {/* Thin Blue Grid Texture (Hidden by default, fades in on hover) */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-[0.06] transition-opacity duration-700 pointer-events-none"
                  style={{
                    backgroundImage: "linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)",
                    backgroundSize: "1rem 1rem"
                  }} 
                />
                
                {/* Glowing Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/0 via-blue-400/10 to-blue-400/0 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700 pointer-events-none" />
                
                {/* Glassy Top Highlight */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent opacity-60 pointer-events-none" />
                
                {/* Actual Content (mockup) */}
                <div className="relative z-10 w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]">
                  {item.mockup}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}