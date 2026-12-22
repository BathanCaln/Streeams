"use client";

import Link from 'next/link';
import { ArrowRight, Globe, Zap, Users, BarChart2, Radio } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-transparent perspective-1000">
      
      {/* --- EXTRA AMBİYANS IŞIĞI (Hero'ya özel) --- */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-b from-purple-600/20 to-cyan-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* --- SOL TARAF: METİNLER --- */}
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider text-purple-300 backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] transition-all cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            GLOBAL CREATOR NETWORK
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            STREAMERS <br /> POINT: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-gradient-x">
              The Digital <br /> Nexus
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
            Yayıncıları ve markaları, verinin gücüyle birleştiren yeni nesil ekosistem. Geleceğin içerik ekonomisine yön verin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            {/* --- GÜNCELLENEN BUTON --- */}
            <Link 
              href="/apply" 
              className="group px-8 py-4 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 border border-cyan-500/50 text-cyan-400 rounded-xl font-bold transition-all hover:bg-cyan-500/30 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-105 flex items-center justify-center backdrop-blur-md"
            >
              <Zap className="mr-2 group-hover:text-yellow-300 transition-colors" size={20} />
              Hemen Başvur
            </Link>
            {/* ------------------------- */}
            
            <Link href="#services" className="px-8 py-4 flex items-center justify-center gap-2 text-gray-300 hover:text-white transition-all font-medium border border-transparent hover:border-white/10 rounded-xl hover:bg-white/5">
              Keşfet
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* --- SAĞ TARAF: YENİ NESİL SİBER REAKTÖR (Cyber Core) --- */}
        <div className="hidden lg:flex relative h-[700px] w-full items-center justify-center select-none pointer-events-none">
           <div className="relative w-[500px] h-[500px] animate-float">
             
             {/* 1. MERKEZ KÜRE */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full z-20 overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.6)]">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-900 opacity-90"></div>
                <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-white/20 to-transparent animate-scan" style={{animationDuration: '3s'}}></div>
             </div>

             {/* 2. İÇ HALKA */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border-[2px] border-cyan-400/30 border-t-cyan-400 border-l-transparent animate-spin-slow shadow-[0_0_30px_rgba(34,211,238,0.2)] z-10" />
             
             {/* 3. DIŞ HALKA */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border-[1px] border-purple-500/20 border-b-purple-500 border-r-transparent shadow-[0_0_30px_rgba(168,85,247,0.2)] z-10" style={{ animation: 'spin-reverse-3d 15s linear infinite' }}>
                <div className="absolute top-[10%] left-[85%] w-3 h-3 bg-white rounded-full shadow-[0_0_15px_white] animate-pulse"></div>
             </div>

             {/* 4. GYROSCOPIC HALKA */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-dashed border-white/10 z-0" style={{ transform: 'rotateX(70deg) rotateY(-10deg)', animation: 'spin 40s linear infinite' }}></div>

             {/* 5. UÇUŞAN İKONLAR */}
             <div className="absolute top-0 left-10 bg-[#050507]/80 backdrop-blur-md p-3 rounded-2xl border border-white/10 shadow-lg animate-float" style={{animationDelay: '1s'}}>
               <Globe className="text-cyan-400" size={24} />
             </div>
             <div className="absolute top-1/2 -right-10 bg-[#050507]/80 backdrop-blur-md p-3 rounded-2xl border border-white/10 shadow-lg animate-float" style={{animationDelay: '2s'}}>
               <BarChart2 className="text-purple-400" size={24} />
             </div>
             <div className="absolute bottom-10 left-0 bg-[#050507]/80 backdrop-blur-md p-3 rounded-2xl border border-white/10 shadow-lg animate-float" style={{animationDelay: '0.5s'}}>
               <Radio className="text-red-400" size={24} />
             </div>
             
             <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
               <line x1="50%" y1="50%" x2="15%" y2="10%" stroke="url(#lineGradient)" strokeWidth="1" />
               <line x1="50%" y1="50%" x2="95%" y2="50%" stroke="url(#lineGradient)" strokeWidth="1" />
               <line x1="50%" y1="50%" x2="10%" y2="85%" stroke="url(#lineGradient)" strokeWidth="1" />
               <defs>
                 <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                   <stop offset="0%" stopColor="#8b5cf6" />
                   <stop offset="100%" stopColor="transparent" />
                 </linearGradient>
               </defs>
             </svg>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;