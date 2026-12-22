"use client";
import { Hexagon, Triangle, Circle, Square, Star } from 'lucide-react';

const Partners = () => {
  const brands = [
    { name: "Nebula Corp", icon: <Hexagon /> },
    { name: "Star Systems", icon: <Triangle /> },
    { name: "Void Energy", icon: <Circle /> },
    { name: "Quantum AI", icon: <Square /> },
    { name: "Galactic TV", icon: <Star /> },
    { name: "Hyper Drive", icon: <Hexagon /> },
    { name: "Solaris", icon: <Triangle /> },
    { name: "Orion Tech", icon: <Circle /> },
  ];

  return (
    /* 1. bg-transparent: Arka planı tamamen şeffaf yaparak alttaki sabit yıldızları gösteriyoruz.
       2. -mt-32: Daha agresif bir yukarı çekme ile Hero'nun içine iyice sokuyoruz.
       3. relative z-20: Yıldızların üzerinde ama ışıkların altında kalmasını sağlıyoruz.
    */
    <section className="relative z-20 -mt-32 md:-mt-40 pt-20 pb-16 bg-transparent overflow-visible">
      
      {/* GEÇİŞ YUMUŞATICI (GRADIENT BRIDGE)
          Bu katman, Hero'nun bittiği yerdeki o sert çizgiyi "eritir". 
      */}
      <div className="absolute inset-x-0 -top-20 h-40 bg-gradient-to-b from-transparent via-[#050507]/50 to-transparent pointer-events-none" />

      <div 
        className="flex gap-16 animate-marquee whitespace-nowrap py-4"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
        }}
      >
        {[...brands, ...brands, ...brands].map((brand, index) => (
          <div key={index} className="flex items-center gap-4 group opacity-25 hover:opacity-100 transition-opacity cursor-pointer">
            <div className="text-gray-400 group-hover:text-cyan-400 transition-colors">
              {brand.icon}
            </div>
            <span className="text-lg md:text-xl font-bold font-mono text-gray-400 group-hover:text-white transition-colors tracking-tighter">
              {brand.name.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Partners;