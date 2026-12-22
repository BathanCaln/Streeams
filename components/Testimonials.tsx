import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Elif Gamer",
      role: "Twitch Partneri",
      text: "Sponsor bulmak hiç bu kadar kolay olmamıştı. Algoritma tam benim kitleme uygun markaları karşıma çıkarıyor.",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Tekno Can",
      role: "YouTube İçerik Üreticisi",
      text: "Ödemelerin düzenli olması ve şeffaf panel sayesinde sadece içerik üretmeye odaklanabiliyorum. Harika bir ekosistem.",
      color: "from-cyan-500 to-blue-500"
    },
    {
      name: "Brand X",
      role: "Global Marka Müdürü",
      text: "Kampanya verilerini anlık takip edebilmek ve ROI analizi yapabilmek bizim için oyun değiştirici oldu.",
      color: "from-yellow-400 to-orange-500"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-transparent relative overflow-hidden">
      
      {/* Arka Plan Efekti: Kayan Meteorlar */}
      <div className="absolute inset-0 z-0 opacity-20">
         <div className="absolute top-10 left-10 w-1 h-1 bg-white shadow-[0_0_20px_white] animate-pulse" />
         <div className="absolute bottom-20 right-20 w-1 h-1 bg-white shadow-[0_0_20px_white] animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold tracking-wider text-sm uppercase">Topluluk</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">Gelen <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Sinyaller</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="group relative p-8 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 hover:bg-[#12121A]/60 transition-all hover:-translate-y-2">
              {/* Alıntı İkonu */}
              <div className="absolute top-6 right-8 text-white/5 group-hover:text-purple-500/20 transition-colors">
                <Quote size={40} />
              </div>

              {/* Yıldızlar */}
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed relative z-10">"{review.text}"</p>

              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} p-[2px]`}>
                   <div className="w-full h-full bg-black rounded-full flex items-center justify-center text-xs font-bold text-white">
                     {review.name.substring(0,2).toUpperCase()}
                   </div>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;