"use client";
import { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';

const CookieBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Gerçek uygulamada localStorage kontrolü yapılır
    const timer = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-float">
      <div className="bg-[#12121A]/90 backdrop-blur-xl border border-purple-500/30 p-6 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        
        {/* Dekoratif Işık */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500" />

        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400">
            <Cookie size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Veri Protokolü</h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Deneyiminizi optimize etmek için galaktik çerezler (cookies) kullanıyoruz. Seyahatinize devam ederek bunu kabul ediyorsunuz.
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShow(false)}
                className="flex-1 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-purple-900/20"
              >
                Onayla
              </button>
              <button 
                onClick={() => setShow(false)}
                className="p-2 hover:bg-white/10 rounded-lg text-gray-400 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;