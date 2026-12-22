"use client";
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050507] flex flex-col items-center justify-center relative overflow-hidden text-center px-4">
      
      {/* Arka Plan Efektleri */}
      <div className="absolute inset-0 bg-starfield opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      {/* 404 Glitch Efekti */}
      <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4 tracking-tighter animate-pulse">
        404
      </h1>
      
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Bağlantı Koptu!</h2>
      <p className="text-gray-400 max-w-md mx-auto mb-10 text-lg">
        Aradığınız sayfa uzay boşluğunda kaybolmuş gibi görünüyor. Koordinatlar hatalı.
      </p>

      {/* Kara Delik (Görsel Temsili) */}
      <div className="relative w-40 h-40 mx-auto mb-12 animate-spin-slow">
         <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-cyan-500 border-b-transparent border-l-transparent shadow-[0_0_50px_rgba(168,85,247,0.5)]" />
         <div className="absolute inset-4 rounded-full bg-black shadow-[inset_0_0_20px_rgba(0,0,0,1)]" />
      </div>

      <Link 
        href="/" 
        className="group flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold transition-all border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
      >
        <Compass className="group-hover:rotate-45 transition-transform" />
        Ana Üsse Dön
      </Link>
    </div>
  );
}