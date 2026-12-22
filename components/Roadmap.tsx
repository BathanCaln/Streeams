// components/Roadmap.tsx
import { ArrowRight } from 'lucide-react';

const Roadmap = () => {
  return (
    // DÜZELTME: 'overflow-hidden' KODUNU SİLDİK.
    // Artık gezegenin altı kesilmeyecek, bir sonraki bölüme hafifçe taşacak.
    <section id="roadmap" className="py-24 bg-transparent relative">
      
      {/* --- KIZIL GEZEGEN (MARS) --- */}
      {/* Konumu hafifçe yukarı aldık (top-1/2 -> top-[40%]) ki kartların ortasına denk gelsin */}
      <div className="absolute top-[40%] right-0 md:-right-20 -translate-y-1/2 z-0 animate-float" style={{animationDuration: '12s'}}>
         
         {/* Gezegen Gövdesi */}
         <div 
           className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full overflow-hidden"
           style={{
             background: 'radial-gradient(circle at 40% 20%, #ef4444, #991b1b, #450a0a)', // Kırmızı Gradient
             boxShadow: 'inset -40px -20px 90px rgba(0,0,0,1), 0 0 50px rgba(239,68,68,0.2)',
             zIndex: 1
           }}
         />
         
         {/* Atmosfer Glow */}
         <div className="absolute inset-0 rounded-full shadow-[0_0_80px_rgba(220,38,38,0.5)] opacity-50 animate-pulse"></div>
      </div>
      
      {/* Nebula */}
      <div className="w-[800px] h-[800px] bg-red-900/10 -bottom-40 -left-40 blur-[120px] z-0 pointer-events-none absolute" />

      {/* --- İÇERİK --- */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col items-center text-center mb-16">
          <div className="px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold tracking-wider text-red-300 mb-4 backdrop-blur-sm">ROADMAP</div>
          <h2 className="text-5xl md:text-6xl font-bold">Geleceğe <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500">Giden Yol</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Kart 1 */}
          <div className="group p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 hover:border-red-500/30 transition-all hover:-translate-y-2 duration-300 hover:bg-[#12121A]/60">
            <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-red-600 flex items-center justify-center text-xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform">Q1</div>
              <span className="text-gray-500 text-sm">2025</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Konsept & Analiz</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">Pazar araştırması, kullanıcı ihtiyaç analizi ve altyapı hazırlıkları.</p>
            <ArrowRight className="text-gray-600 group-hover:text-red-400 group-hover:translate-x-2 transition-all" />
          </div>

          {/* Kart 2 */}
          <div className="group p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 hover:border-red-500/30 transition-all hover:-translate-y-2 duration-300 hover:bg-[#12121A]/60">
             <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-600 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform">Q2</div>
              <span className="text-gray-500 text-sm">2025</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Geliştirme & Beta</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">Platform geliştirme, kapalı beta testleri ve ilk yayıncı alımları.</p>
            <ArrowRight className="text-gray-600 group-hover:text-red-400 group-hover:translate-x-2 transition-all" />
          </div>

          {/* Kart 3 */}
          <div className="relative group p-8 rounded-3xl bg-[#1A0520]/60 backdrop-blur-md border border-red-500/20 shadow-[0_0_40px_rgba(220,38,38,0.1)] hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_60px_rgba(220,38,38,0.2)]">
             <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold border border-green-500/20">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>Aktif Faz
             </div>
            <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xl font-bold text-white shadow-[0_0_20px_rgba(34,211,238,0.4)] group-hover:scale-110 transition-transform">Q3</div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Resmi Lansman</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-8">Global lansman, büyük marka ortaklıkları ve ekosistem genişlemesi.</p>
            <ArrowRight className="text-white group-hover:translate-x-2 transition-transform" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Roadmap;