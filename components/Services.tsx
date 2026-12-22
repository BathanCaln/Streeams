// components/Services.tsx
import { Link2, ShieldCheck, Headphones, BarChart3, Users } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-transparent relative">
      
      {/* --- MAVİ GEZEGEN (KONUM DÜZELTİLDİ: BOTTOM -> TOP) --- */}
      {/* Artık Roadmap'e sarkmaması için yukarıya (top-20) aldık */}
      <div className="absolute top-20 -left-20 z-0 pointer-events-none opacity-80">
        
        {/* Gezegen Gövdesi */}
        <div 
          className="planet-base w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full overflow-hidden absolute"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #22d3ee, #0891b2, #164e63)', // Mavi Gradient
            boxShadow: 'inset -40px -20px 80px rgba(0,0,0,0.8), 0 0 60px rgba(6,182,212,0.3)',
            zIndex: 1
          }}
        >
          {/* Fırtına Bantları */}
          <div className="absolute inset-0 w-full h-full opacity-30" 
               style={{
                 background: 'repeating-linear-gradient(-45deg, transparent 0px, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
               }} 
          />
        </div>

        {/* Halka */}
        <div 
          className="absolute top-1/2 left-1/2 rounded-full border-[40px] border-white/5 w-[400px] h-[400px] md:w-[700px] md:h-[700px]"
          style={{
            transform: 'translate(-50%, -50%) rotateX(75deg) rotateY(15deg)',
            borderLeftColor: 'rgba(255,255,255,0.2)',
            borderRightColor: 'rgba(255,255,255,0.2)',
            zIndex: 0
          }}
        />
      </div>
      
      {/* Nebula */}
      <div className="nebula w-[800px] h-[800px] bg-cyan-900/20 top-0 right-0 blur-[100px] z-0 pointer-events-none absolute" />

      {/* --- İÇERİK --- */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">HİZMETLERİMİZ</h2>
            <p className="text-2xl text-gray-500 font-light">& Çözümlerimiz</p>
          </div>
          <p className="text-gray-400 max-w-sm text-right hidden md:block">
            Yayıncılar ve markalar için uçtan uca platform deneyimi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {/* Kartlar (Değişiklik yok, aynen kalacak) */}
          <div className="p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 hover:border-cyan-500/30 transition-colors flex flex-col justify-between h-[300px] group hover:bg-[#12121A]/60">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
              <Link2 size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Sponsor Eşleştirme</h3>
              <p className="text-gray-400 text-sm">AI destekli algoritma ile yayıncıları uygun markalarla otomatik eşleştirir.</p>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 overflow-hidden relative group h-[300px] hover:bg-[#12121A]/60">
            <div className="absolute inset-0 bg-gradient-to-t from-[#12121A]/80 to-transparent z-10" />
            <div className="absolute inset-4 bg-gray-800/30 rounded-xl border border-white/10 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                <Users className="text-gray-400" size={48} />
            </div>
            <div className="absolute bottom-8 left-8 z-20">
              <h3 className="text-xl font-bold">Yayıncı Profilleri</h3>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 overflow-hidden relative group h-[300px] hover:bg-[#12121A]/60">
             <div className="absolute inset-0 bg-gradient-to-t from-[#12121A]/80 to-transparent z-10" />
            <div className="absolute inset-4 bg-cyan-900/20 rounded-xl border border-cyan-500/20 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                <BarChart3 className="text-cyan-600" size={48} />
            </div>
            <div className="absolute bottom-8 left-8 z-20">
              <h3 className="text-xl font-bold">Analiz & Raporlama</h3>
            </div>
          </div>
          <div className="md:col-span-2 p-8 rounded-3xl bg-[#1A103C]/40 backdrop-blur-md border border-white/5 flex flex-col justify-center relative overflow-hidden group hover:bg-[#1A103C]/60 hover:border-purple-500/30 transition-colors">
             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/30 transition-colors" />
             <h3 className="text-2xl font-bold mb-3">İşbirliği Yönetimi</h3>
             <p className="text-gray-300 max-w-lg mb-6">Tüm anlaşmalarınızı tek platformdan yönetin.</p>
             <button className="w-fit px-6 py-2 rounded-full border border-purple-400/30 text-purple-300 text-sm hover:bg-purple-500/20 transition-colors">
               Yakında
             </button>
          </div>
          <div className="p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 flex flex-col justify-center hover:bg-[#12121A]/60 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4"><ShieldCheck size={20} /></div>
            <h3 className="font-bold mb-1">Güvenli Ödemeler</h3>
          </div>
          <div className="p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 flex flex-col justify-center hover:bg-[#12121A]/60 transition-colors">
             <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 mb-4"><Headphones size={20} /></div>
            <h3 className="font-bold mb-1">7/24 Destek</h3>
            <p className="text-gray-400 text-xs">Her zaman yanınızdayız</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;