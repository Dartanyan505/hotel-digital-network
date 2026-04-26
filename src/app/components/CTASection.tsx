import { Calendar, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import logoImg from '../../imports/logo10.png';

export function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-zinc-200 bg-white font-sans">
      <div className="relative mx-auto max-w-[1440px] px-6 py-24 lg:px-16">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[36px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-zinc-50 px-8 py-16 shadow-[0_30px_80px_-50px_rgba(37,99,235,0.35)] md:px-14 md:py-20">
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{ backgroundPosition: ['0px 0px', '48px 48px'] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(59,130,246,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.08) 1px, transparent 1px)',
                backgroundSize: '3rem 3rem',
              }}
              className="absolute right-0 top-0 h-[140%] w-[140%] -translate-x-1/5 -translate-y-1/5 opacity-60"
            />
            <div className="absolute -right-16 top-10 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
            <div className="absolute -left-12 bottom-0 h-56 w-56 rounded-full bg-sky-100/60 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h2 className="mb-6 text-5xl font-bold leading-[1] tracking-[-0.035em] text-zinc-950 md:text-7xl">
                Hazır mısınız?
              </h2>
              <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-zinc-600 md:text-xl">
                Otelinizin online gelirlerini maksimize edin, komisyon giderlerini sıfırlayın.
                Bugün bir demo randevusu alın.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <button className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-[0_20px_40px_-20px_rgba(37,99,235,0.55)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 sm:w-auto">
                <span className="absolute inset-0 h-full w-full rounded-xl bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <Calendar className="relative z-10 h-5 w-5" />
                <span className="relative z-10">Demo Randevusu Alın</span>
              </button>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-8 py-4 font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 sm:w-auto">
                <Phone className="h-5 w-5 text-zinc-500" />
                Bizi Arayın
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      <footer className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-6 py-10 text-left md:flex-row md:items-center lg:px-16">
          <div className="flex flex-col gap-5">
            <img
              src={logoImg}
              alt="Hotel Digital Network Logo"
              className="h-8 w-auto origin-left object-contain"
            />
            <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
              Oteller için yeni nesil dijital büyüme ve direkt rezervasyon teknolojileri ajansı.
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 text-sm text-zinc-500 md:items-end">
            <div className="flex flex-wrap items-center gap-6">
              <a href="#" className="transition-colors hover:text-zinc-950">
                Gizlilik Politikası
              </a>
              <a href="#" className="transition-colors hover:text-zinc-950">
                Kullanım Şartları
              </a>
              <a href="#" className="transition-colors hover:text-zinc-950">
                İletişim
              </a>
            </div>
            <div>© 2026 Hotel Digital Network. Tüm hakları saklıdır.</div>
          </div>
        </div>
      </footer>
    </section>
  );
}
