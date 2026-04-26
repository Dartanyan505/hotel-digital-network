import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'motion/react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const data = [
  { month: 'Oca', ota: 80, direct: 20 },
  { month: 'Şub', ota: 75, direct: 25 },
  { month: 'Mar', ota: 65, direct: 35 },
  { month: 'Nis', ota: 55, direct: 45 },
  { month: 'May', ota: 40, direct: 60 },
  { month: 'Haz', ota: 30, direct: 70 },
  { month: 'Tem', ota: 25, direct: 85 },
  { month: 'Ağu', ota: 20, direct: 95 },
];

function CountUpNumber({ end, suffix = "", prefix = "", decimals = 0, duration = 2 }: { end: number, suffix?: string, prefix?: string, decimals?: number, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000 });

  useEffect(() => {
    if (inView) {
      animate(motionValue, end, { duration });
    }
  }, [inView, end, motionValue, duration]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = prefix + latest.toFixed(decimals) + suffix;
      }
    });
  }, [springValue, prefix, suffix, decimals]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}

export function ProofSection() {
  const [chartKey, setChartKey] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  
  const chartRef = useRef(null);
  const chartInView = useInView(chartRef, { once: true, margin: "-20%" });

  // Re-trigger chart animation when in view
  useEffect(() => {
    if (chartInView) {
      setChartKey(prev => prev + 1);
    }
  }, [chartInView]);

  return (
    <section ref={ref} className="py-32 bg-zinc-50 border-b border-zinc-200 font-sans overflow-hidden relative">
      
      {/* Ambient Moving Blob */}
      <motion.div 
        animate={{ 
          x: [-100, 100, -100],
          y: [-50, 50, -50],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-300/10 rounded-full blur-[100px] pointer-events-none"
      />
      
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-zinc-950 tracking-[-0.02em] leading-[1.05] mb-6">
                Sadece trafik değil, <br />
                karlı büyüme.
              </h3>
              <p className="text-lg text-zinc-600 mb-10 leading-relaxed">
                Sistemimizi uygulayan oteller, ilk 6 ay içerisinde OTA bağımlılığını %60 oranında azaltırken, toplam online gelirlerini artırdı.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="p-6 bg-white border border-zinc-200 rounded-xl shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
              >
                <div className="text-4xl font-bold text-zinc-950 mb-2">
                  <CountUpNumber end={3.2} suffix="x" decimals={1} />
                </div>
                <div className="text-sm font-semibold text-zinc-500 uppercase tracking-wide">ROI Artışı</div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="p-6 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-blue-600/40 hover:shadow-xl"
              >
                <div className="text-4xl font-bold mb-2">
                  <CountUpNumber prefix="-%" end={65} duration={2.5} />
                </div>
                <div className="text-sm font-semibold text-blue-100 uppercase tracking-wide">Komisyon Gideri</div>
              </motion.div>
            </div>
          </div>

          {/* Chart Area */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 bg-white p-8 border border-zinc-200 rounded-2xl shadow-xl shadow-zinc-200/50 transition-all duration-300 hover:shadow-2xl hover:shadow-zinc-200/60"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-lg font-bold text-zinc-900">Rezervasyon Dağılımı</h4>
                <div className="mt-1 text-sm text-zinc-500">
                  Hotel Digital Network sonrası kanal dengesi
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-sm text-zinc-600 font-medium">OTA Kanalları</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600" />
                  <span className="text-sm text-zinc-600 font-medium">Direct Booking</span>
                </div>
              </div>
            </div>
            
            <div ref={chartRef} className="h-[400px] w-full min-w-0">
              {chartInView && (
                <ResponsiveContainer width="100%" height="100%" minWidth={1}>
                  <AreaChart key={chartKey} data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs key="gradients">
                      <linearGradient id="colorOta" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area isAnimationActive={true} animationDuration={2000} animationEasing="ease-in-out" type="monotone" dataKey="ota" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorOta)" />
                    <Area isAnimationActive={true} animationDuration={2000} animationEasing="ease-in-out" type="monotone" dataKey="direct" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorDirect)" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
