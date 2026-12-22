// components/FAQ.tsx
"use client";
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Streamers Point yayıncılar için ücretli mi?",
      answer: "Hayır, yayıncılar için platforma katılmak ve profil oluşturmak tamamen ücretsizdir. Sadece başarılı işbirliklerinden küçük bir hizmet bedeli alınır."
    },
    {
      question: "Markalar hangi kriterlere göre yayıncı seçebilir?",
      answer: "Markalar; izleyici kitlesi, kategori, etkileşim oranları ve yayın saatleri gibi detaylı filtreleri kullanarak hedeflerine en uygun yayıncıları bulabilirler."
    },
    {
      question: "Ödemeler ne zaman ve nasıl yapılır?",
      answer: "Tamamlanan kampanyaların ödemeleri, kampanya bitimini takip eden ayın ilk haftasında belirttiğiniz banka hesabına otomatik olarak yatırılır."
    },
    {
      question: "Sözleşme süreci nasıl işliyor?",
      answer: "Tüm süreç dijital olarak yönetilir. Teklif onaylandığında akıllı sözleşmeler devreye girer ve her iki tarafın haklarını platform üzerinden koruma altına alır."
    }
  ];

  return (
    <section id="faq" className="py-32 bg-transparent relative overflow-hidden">
      
      {/* --- DÜZELTME: GRİ SİS KATMANI KALDIRILDI --- */}
      {/* Buradaki büyük gradient div'i sildik. Artık zemin %100 siyah ve şeffaf. */}
      
      {/* --- BAĞLANTI HATTI (OMURGA) --- */}
      {/* Dikey çizgi (Daha ince ve zarif) */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-purple-500/20 to-transparent z-0 pointer-events-none" />
      
      {/* Bağlantı Noktası (Parlayan Düğüm) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_15px_white] z-10" />


      {/* --- MOR SİBER GEZEGEN (ORTADA) --- */}
      {/* Opacity değerini biraz düşürdük (0.6 -> 0.4) ki siyahı grileştirmesin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none opacity-40">
         <div 
           className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full overflow-hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
           style={{
             background: 'radial-gradient(circle at 50% 50%, #d8b4fe, #9333ea, #3b0764)', 
             boxShadow: 'inset 0 0 100px rgba(0,0,0,1), 0 0 80px rgba(168,85,247,0.2)', // Gölgeyi artırdık
             zIndex: 1
           }}
         />
         {/* Halkalar */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] md:w-[750px] md:h-[750px] border border-purple-500/20 rounded-full animate-spin-slow"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] md:w-[900px] md:h-[900px] border border-purple-500/10 rounded-full animate-spin-reverse-3d"></div>
      </div>

      {/* --- İÇERİK --- */}
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Başlık */}
        <div className="text-center mb-16 relative">
          {/* Sadece başlığın arkasına çok hafif bir spot ışığı (Gri sis yapmaz) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-purple-500/10 blur-[60px] -z-10" />
          
          <span className="inline-block py-1 px-3 rounded-full bg-purple-500/5 border border-purple-500/10 text-purple-300 font-semibold tracking-wider text-xs uppercase mb-4">
            Merak Edilenler
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-2 text-white drop-shadow-xl">Sıkça Sorulan Sorular</h2>
        </div>

        {/* Sorular Listesi */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              // DÜZELTME: Kart arka planını daha şeffaf yaptık
              className={`rounded-2xl overflow-hidden transition-all duration-500 group border backdrop-blur-sm ${
                openIndex === index 
                ? 'border-purple-500/40 bg-[#1A103C]/30 shadow-[0_0_30px_rgba(168,85,247,0.1)]' 
                : 'border-white/5 bg-transparent hover:bg-white/5 hover:border-white/10'
              }`}
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-medium text-lg transition-colors duration-300 ${openIndex === index ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                
                {/* İkon */}
                <div className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-500 ml-4 flex-shrink-0 ${openIndex === index ? 'bg-purple-500 text-white rotate-180 shadow-lg shadow-purple-500/50' : 'bg-white/5 text-gray-400 group-hover:bg-white/10'}`}>
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;