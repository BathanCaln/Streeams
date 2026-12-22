"use client";

import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/lib/supabaseClient';

// --- AnimatedCounter (Görsel Sayaç Efekti) ---
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime: number | null = null;
          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3); 
            setCount(Math.floor(easeOut * end));
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => { if (countRef.current) observer.unobserve(countRef.current); };
  }, [end, duration, hasAnimated]);

  return <span ref={countRef} className="tabular-nums">{count}{suffix}</span>;
};

// --- ANA BİLEŞEN ---
const Stats = () => {
  const [approvedCount, setApprovedCount] = useState(0); // Onaylı yayıncı sayısı
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getStats() {
      // 1. SADECE 'approved' durumundaki başvuruları say
      const { count, error } = await supabase
        .from('applications') 
        .select('*', { count: 'exact', head: true })
        .eq('status', 'approved'); // Sadece onaylananları filtrele

      if (error) {
        console.error("İstatistik çekme hatası:", error);
      } else {
        setApprovedCount(count || 0);
      }
      setLoading(false);
    }

    getStats();
  }, []);

  return (
    <section id="stats" className="py-24 bg-transparent relative">
      
      {/* ARKA PLAN EFEKTLERİ */}
      <div className="absolute -top-20 right-0 md:right-10 z-0 pointer-events-none opacity-100">
         <div 
           className="w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden absolute right-0"
           style={{
             background: 'radial-gradient(circle at 50% 50%, #d8b4fe, #9333ea, #3b0764)', 
             boxShadow: 'inset 0 0 80px rgba(0,0,0,0.8), 0 0 80px rgba(168,85,247,0.4)',
             zIndex: 1
           }}
         />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-16">
          <span className="text-purple-400 font-semibold tracking-wider text-sm uppercase">Gücümüz</span>
          <h2 className="text-4xl md:text-6xl font-bold mt-2 mb-6 text-white">
            Onaylı <span className="italic font-serif text-gray-400">Yayıncı</span> <br />
            Ağımız
          </h2>
          <p className="text-gray-400 text-lg max-w-xl">
            Sadece kalite standartlarımızı karşılayan, topluluğuyla güçlü bağlar kuran yayıncılarla çalışıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Sol Kart - CANLI ONAYLI YAYINCI SAYISI */}
          <div className="group relative p-10 rounded-3xl bg-[#1A103C]/40 backdrop-blur-md border border-white/5 hover:bg-[#1A103C]/60 transition-colors overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-white text-black p-3 rounded-full"><ArrowUpRight size={24} /></div>
            </div>
            <div className="mt-12">
              <h3 className="text-6xl md:text-7xl font-serif italic mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400">
                {loading ? (
                   <span className="text-4xl animate-pulse">...</span> 
                ) : (
                   <AnimatedCounter end={approvedCount} suffix="" duration={2500} />
                )}
              </h3>
              <p className="text-2xl font-bold text-white mb-2">Onaylı Yayıncı</p>
              <p className="text-gray-400">Kürasyonumuzdan başarıyla geçen içerik üreticileri.</p>
            </div>
          </div>

          {/* Sağ Kart - Marka Ortaklığı */}
          <div className="group relative p-10 rounded-3xl bg-[#0B2A42]/40 backdrop-blur-md border border-white/5 hover:bg-[#0B2A42]/60 transition-colors overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-white text-black p-3 rounded-full"><ArrowUpRight size={24} /></div>
            </div>
            <div className="mt-12">
              <h3 className="text-6xl md:text-7xl font-serif italic mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
                <AnimatedCounter end={12} suffix="+" duration={2000} />
              </h3>
              <p className="text-2xl font-bold text-white mb-2">Global Partner</p>
              <p className="text-gray-400">Markalar için ölçülebilir ve şeffaf büyüme kanalları.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;