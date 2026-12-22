// components/Team.tsx
import Link from 'next/link';
import { Linkedin, Twitter, Github } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    { name: "Ahmet Yılmaz", role: "Kurucu Ortak & CEO", image: "AH", color: "from-yellow-400 to-orange-500" },
    { name: "Zeynep Kaya", role: "CTO & Lead Developer", image: "ZK", color: "from-cyan-400 to-blue-500" },
    { name: "Mehmet Demir", role: "Head of Marketing", image: "MD", color: "from-purple-400 to-pink-500" },
    { name: "Ayşe Çelik", role: "Community Manager", image: "AÇ", color: "from-green-400 to-emerald-500" }
  ];

  return (
    // DÜZELTME: 'overflow-hidden' KALDIRILDI
    <section id="team" className="py-24 bg-transparent relative">
      
      {/* --- ÖZEL GEZEGEN: ALTIN YILDIZ (GÜNEŞ) --- */}
      <div className="absolute top-20 -left-20 z-0 animate-float" style={{animationDuration: '14s'}}>
         {/* Gezegen Gövdesi (Manuel renk) */}
         <div 
           className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden absolute"
           style={{
             background: 'radial-gradient(circle at 30% 30%, #facc15, #ca8a04, #422006)', // Altın Sarısı Gradient
             boxShadow: 'inset -40px -20px 80px rgba(0,0,0,0.8), 0 0 60px rgba(250, 204, 21, 0.3)',
             zIndex: 1
           }}
         />
         {/* Etrafındaki Hare (Glow) */}
         <div className="absolute inset-0 rounded-full shadow-[0_0_100px_rgba(250,204,21,0.4)] opacity-60 animate-pulse"></div>
      </div>

      {/* Sağ tarafta hafif nebula */}
      <div className="nebula w-[600px] h-[600px] bg-yellow-600/10 bottom-0 right-0 blur-[100px] z-0 pointer-events-none absolute" />

      {/* --- İÇERİK --- */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Başlık */}
        <div className="text-center mb-16">
          <span className="text-yellow-400 font-semibold tracking-wider text-sm uppercase">Kadro</span>
          <h2 className="text-5xl md:text-6xl font-bold mt-2">Takım <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Arkadaşları</span></h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Dijital dünyanın sınırlarını zorlayan, tutkulu ve yaratıcı beyinlerden oluşan ekibimizle tanışın.
          </p>
        </div>

        {/* Kartlar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="group p-6 rounded-3xl bg-[#12121A]/40 backdrop-blur-md border border-white/5 hover:bg-[#12121A]/60 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br ${member.color} p-[2px]`}>
                <div className="w-full h-full rounded-full bg-[#050507] flex items-center justify-center overflow-hidden">
                   <span className={`text-2xl font-bold bg-gradient-to-br ${member.color} bg-clip-text text-transparent`}>
                     {member.image}
                   </span>
                </div>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-gray-400 text-sm">{member.role}</p>
              </div>
              <div className="flex justify-center gap-4 opacity-60 group-hover:opacity-100 transition-opacity">
                <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-blue-400 transition-colors">
                  <Linkedin size={18} />
                </Link>
                <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-sky-400 transition-colors">
                  <Twitter size={18} />
                </Link>
                <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-colors">
                  <Github size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;