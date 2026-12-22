// components/Pricing.tsx
import { Check } from 'lucide-react';
import TiltCard from './TiltCard'; // YENİ: TiltCard bileşenini içe aktardık

const Pricing = () => {
  const plans = [
    {
      name: "Keşifçi",
      price: "0",
      features: ["Temel Profil", "Aylık 3 Başvuru", "Topluluk Erişimi"],
      color: "border-white/10",
      glow: "hover:border-gray-500",
      button: "bg-white/10 text-white"
    },
    {
      name: "Kaptan",
      price: "29",
      features: ["Onaylı Rozet", "Sınırsız Başvuru", "Öne Çıkarılma", "Detaylı Analitik"],
      color: "border-purple-500/50",
      glow: "shadow-[0_0_30px_rgba(168,85,247,0.2)] border-purple-500",
      button: "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-900/40",
      popular: true
    },
    {
      name: "Amiral",
      price: "99",
      features: ["VIP Destek", "Marka İşbirlikleri", "Erken Erişim", "Özel Menajer"],
      color: "border-cyan-500/30",
      glow: "hover:border-cyan-500",
      button: "bg-cyan-900/30 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20"
    }
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Katılım <span className="text-purple-400">Planları</span></h2>
          <p className="text-gray-400 mt-4">Yolculuğunuza uygun seviyeyi seçin.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            // WRAPPER DIV: Ölçeklendirme (Scale) ve Z-Index burada yönetilir
            // TiltCard kendi transform'unu yönettiği için scale'i dışarı aldık.
            <div 
              key={index} 
              className={`transition-transform duration-300 ${plan.popular ? 'scale-110 z-10' : 'hover:scale-105 z-0'}`}
            >
              {/* TILTCARD: 3D Efekt, Arka Plan ve İçerik burada */}
              <TiltCard className={`relative p-8 rounded-3xl backdrop-blur-md bg-[#12121A]/60 border h-full flex flex-col justify-between ${plan.color} ${plan.glow}`}>
                
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-purple-500 text-xs font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                    EN POPÜLER
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-gray-300 mb-2">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-500 mb-1">/ay</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                        <div className={`p-1 rounded-full ${plan.popular ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-800 text-gray-400'}`}>
                          <Check size={12} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.button}`}>
                  Seçim Yap
                </button>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;