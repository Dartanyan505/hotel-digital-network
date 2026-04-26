import { ArrowRight, Globe, Lock, ShieldCheck, CreditCard, Users, TrendingDown, TrendingUp } from 'lucide-react';

export function ScrollRevealSplit() {
  return (
    <section className="py-32 bg-white relative font-sans border-b border-zinc-200">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        
        {/* Section Header */}
        <div className="mb-20 max-w-2xl">
          <h2 className="text-sm font-bold tracking-widest text-zinc-400 uppercase mb-4">Akış Karşılaştırması</h2>
          <h3 className="text-4xl font-bold text-zinc-950 tracking-tight">İki farklı yol. Tek bir kazanan.</h3>
          <p className="mt-4 text-zinc-600 text-lg">OTA platformlarının kestiği yüksek komisyonları ve müşteri verisi kaybını, kendi sisteminizle nasıl kara dönüştürebileceğinizi görün.</p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
          
          {/* Left Side: OTA Flow */}
          <div className="bg-zinc-50 p-12 lg:p-16 relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingDown className="w-32 h-32 text-red-500" />
            </div>
            
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100/50 border border-red-200 text-red-700 rounded text-xs font-bold uppercase tracking-wider mb-6">
                Eski Yöntem
              </div>
              <h4 className="text-3xl font-bold text-zinc-900">OTA Platformları</h4>
            </div>

            <div className="space-y-6 relative z-10">
              {/* Feature Box */}
              <div className="p-6 bg-white border border-zinc-200 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-red-50 flex items-center justify-center shrink-0 border border-red-100">
                    <CreditCard className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900 mb-1">Yüksek Komisyon Oranları</h5>
                    <p className="text-sm text-zinc-600 leading-relaxed">Her rezervasyonda %15 ile %25 arasında değişen kesintilerle kar marjınız erir.</p>
                  </div>
                </div>
              </div>

              {/* Feature Box */}
              <div className="p-6 bg-white border border-zinc-200 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-zinc-100 flex items-center justify-center shrink-0 border border-zinc-200">
                    <Lock className="w-5 h-5 text-zinc-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900 mb-1">Müşteri Verisi Kaybı</h5>
                    <p className="text-sm text-zinc-600 leading-relaxed">Misafirlerin iletişim bilgileri OTA'da kalır, yeniden pazarlama yapamazsınız.</p>
                  </div>
                </div>
              </div>

              {/* Feature Box */}
              <div className="p-6 bg-white border border-zinc-200 rounded-xl opacity-70">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-zinc-100 flex items-center justify-center shrink-0 border border-zinc-200">
                    <Globe className="w-5 h-5 text-zinc-400" />
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900 mb-1">Marka Görünmezliği</h5>
                    <p className="text-sm text-zinc-600 leading-relaxed">Oteliniz, yüzlerce rakip arasında sadece bir fiyat etiketine dönüşür.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Direct Booking Flow */}
          <div className="bg-white p-12 lg:p-16 relative">
             <div className="absolute top-0 right-0 p-8 opacity-5">
              <TrendingUp className="w-32 h-32 text-emerald-500" />
            </div>

            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded text-xs font-bold uppercase tracking-wider mb-6">
                Yeni Sistem
              </div>
              <h4 className="text-3xl font-bold text-zinc-900">Direct Booking</h4>
            </div>

            <div className="space-y-6 relative z-10">
              {/* Feature Box */}
              <div className="p-6 bg-zinc-950 rounded-xl shadow-xl shadow-zinc-900/10 transform transition-transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1">Maksimum Kar Marjı</h5>
                    <p className="text-sm text-zinc-400 leading-relaxed">%0 OTA komisyonu. Gelirinizin tamamı otelinizin kasasında kalır.</p>
                  </div>
                </div>
              </div>

              {/* Feature Box */}
              <div className="p-6 bg-white border-2 border-emerald-500 rounded-xl shadow-lg shadow-emerald-500/5 relative">
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
                  <ShieldCheck className="w-3 h-3 text-white" />
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-emerald-50 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900 mb-1">Tam Veri Sahipliği</h5>
                    <p className="text-sm text-zinc-600 leading-relaxed">Misafirlerin tüm datasına sahip olun, sadakat programları ve remarketing uygulayın.</p>
                  </div>
                </div>
              </div>

              {/* Feature Box */}
              <div className="p-6 bg-white border border-zinc-200 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-zinc-50 flex items-center justify-center shrink-0 border border-zinc-100">
                    <Globe className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900 mb-1">Güçlü Marka İmajı</h5>
                    <p className="text-sm text-zinc-600 leading-relaxed">Kendi web sitenizde misafire otelinizin gerçek hikayesini ve değerini sunun.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}