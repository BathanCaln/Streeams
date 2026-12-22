// components/Contact.tsx
"use client"; // Etkileşim olduğu için bu satır şart
import { useState } from 'react';
import { Send, Loader2, CheckCircle } from 'lucide-react';

const Contact = () => {
  // Buton durumunu yöneten state
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Sayfanın yenilenmesini engelle
    setStatus('loading');
    
    // Backend simülasyonu (2 saniye bekle)
    setTimeout(() => {
      setStatus('success');
      // 3 saniye sonra butonu sıfırla
      setTimeout(() => setStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 bg-transparent relative overflow-hidden">
      
      {/* --- EFEKTLER --- */}
      {/* 1. Olay Ufku Işığı */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-t from-purple-900/50 via-cyan-900/20 to-transparent blur-[120px] z-0 pointer-events-none" />
      
      {/* 2. İnce Çizgi (Ufuk Çizgisi) */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent z-10" />

      {/* --- İÇERİK --- */}
      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl font-bold mb-4 text-white">Hadi Başlayalım</h2>
        <p className="text-gray-400 mb-12">Yayıncı mısınız, marka mı? Hemen iletişime geçin ve fırsatları keşfedin.</p>

        {/* Form: onSubmit eklendi */}
        <form onSubmit={handleSubmit} className="bg-[#12121A]/60 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 text-left space-y-6 shadow-2xl hover:border-purple-500/30 transition-colors duration-500">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ad Soyad */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">Ad Soyad *</label>
              <input 
                required
                type="text" 
                placeholder="Adınızı girin" 
                className="w-full bg-[#050507]/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:bg-[#050507]/80 transition-all text-white placeholder:text-gray-600" 
              />
            </div>
            
            {/* E-posta */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400 ml-1">E-posta *</label>
              <input 
                required
                type="email" 
                placeholder="ornek@email.com" 
                className="w-full bg-[#050507]/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:bg-[#050507]/80 transition-all text-white placeholder:text-gray-600" 
              />
            </div>
          </div>

          {/* Telefon */}
          <div className="space-y-2">
            <label className="text-sm text-gray-400 ml-1">Telefon</label>
            <input 
              type="tel" 
              placeholder="+90 5XX XXX XX XX" 
              className="w-full bg-[#050507]/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:bg-[#050507]/80 transition-all text-white placeholder:text-gray-600" 
            />
          </div>

          {/* Mesaj */}
          <div className="space-y-2">
            <label className="text-sm text-gray-400 ml-1">Mesajınız *</label>
            <textarea 
              required
              rows={4} 
              placeholder="Mesajınızı buraya yazın..." 
              className="w-full bg-[#050507]/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:bg-[#050507]/80 transition-all resize-none text-white placeholder:text-gray-600"
            ></textarea>
            <p className="text-right text-xs text-gray-500">0/500</p>
          </div>

          {/* GÖNDER BUTONU (Dinamik Hale Getirildi) */}
          <button 
            type="submit" 
            disabled={status !== 'idle'}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(168,85,247,0.4)] active:scale-95 flex items-center justify-center gap-2 ${
              status === 'success' 
              ? 'bg-green-600 hover:bg-green-500' // Başarılıysa Yeşil
              : 'bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-90' // Normalse Gradient
            }`}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="animate-spin" /> Gönderiliyor...
              </>
            ) : status === 'success' ? (
              <>
                <CheckCircle /> Mesaj İletildi!
              </>
            ) : (
              <>
                Mesaj Gönder <Send size={18} />
              </>
            )}
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;