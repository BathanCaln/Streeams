"use client";
import { useEffect, useState } from 'react';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2.5 saniye sonra yükleme ekranını kapat
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-[#050507] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Arka Plan Efekti */}
      <div className="absolute inset-0 bg-starfield opacity-50 animate-pulse" />
      
      {/* Merkez Reaktör */}
      <div className="relative">
        {/* Dönen Dış Halkalar */}
        <div className="w-32 h-32 rounded-full border-t-4 border-l-4 border-cyan-500/50 border-r-transparent border-b-transparent animate-spin-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-24 h-24 rounded-full border-b-4 border-r-4 border-purple-500/50 border-t-transparent border-l-transparent animate-spin-reverse-3d absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        
        {/* Ortadaki Logo/Güç Kaynağı */}
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center relative z-10 shadow-[0_0_50px_rgba(255,255,255,0.8)] animate-pulse">
           <span className="text-black font-bold text-xl">SP</span>
        </div>
      </div>

      {/* Yükleme Yazısı ve Bar */}
      <div className="mt-12 text-center relative z-10">
        <h2 className="text-white font-mono text-lg tracking-[0.3em] mb-4 animate-pulse">
          SYSTEM INITIALIZING
        </h2>
        
        {/* Progress Bar */}
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 animate-[width_2s_ease-in-out_forwards] w-0" />
        </div>
        
        <p className="text-cyan-500/60 text-xs mt-2 font-mono">
          Connecting to Neural Network...
        </p>
      </div>

    </div>
  );
};

export default LoadingScreen;