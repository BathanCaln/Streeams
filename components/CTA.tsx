// components/CTA.tsx
import Link from 'next/link';
import { Rocket, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    // DÜZELTME: 'overflow-hidden' KODUNU SİLDİK.
    // Bu sayede içerideki devasa ışık hüzmesi yukarı ve aşağı taşacak.
    <section className="py-32 relative bg-transparent z-20">
      
      {/* Arka Plan Portalı (Işık Hüzmesi) */}
      {/* Bu ışık artık önceki ve sonraki bölümlere taşarak birleşecek */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[1000px] h-[1000px] bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full blur-[150px] animate-pulse" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* ... (İçerik kısmı aynı kalıyor) ... */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-sm font-semibold mb-8 backdrop-blur-md">
          <Rocket size={16} />
          <span>Sınırlı Kontenjan</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
          Yolculuğa Başlamaya <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Hazır mısın?</span>
        </h2>

        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Geleceğin içerik ekonomisinde yerini ayırt. Markalar ve yayıncılar için en gelişmiş ekosisteme katıl.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link 
            href="/login" 
            className="group relative px-10 py-5 bg-white text-black rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] flex items-center gap-3 overflow-hidden"
          >
            <span className="relative z-10">Hemen Katıl</span>
            <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-200 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
          </Link>

          <Link 
            href="#contact" 
            className="px-10 py-5 rounded-2xl font-bold text-white border border-white/10 hover:bg-white/5 transition-all hover:scale-105"
          >
            İletişime Geç
          </Link>
        </div>

      </div>
    </section>
  );
};

export default CTA;