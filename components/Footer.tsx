import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Zap } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#050507] pt-20 pb-10 overflow-hidden">
      
      {/* --- GALAKTİK ZEMİN EFEKTİ --- */}
      {/* Footer'ın en tepesinden taşan devasa bir ışık */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[200px] bg-purple-900/20 blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        
        {/* Kolon 1: Logo ve Açıklama */}
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white" fill="currentColor" />
            </div>
            <span className="font-bold text-white tracking-tight">STREAMERS POINT</span>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed">
            Dijital içerik üreticileri ve markalar için yeni nesil işbirliği platformu. Geleceği birlikte inşa ediyoruz.
          </p>
        </div>

        {/* Kolon 2: Platform */}
        <div>
          <h4 className="font-bold text-white mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Yayıncılar</Link></li>
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Markalar</Link></li>
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Ajanslar</Link></li>
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Fiyatlandırma</Link></li>
          </ul>
        </div>

        {/* Kolon 3: Kurumsal */}
        <div>
          <h4 className="font-bold text-white mb-6">Kurumsal</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Hakkımızda</Link></li>
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Kariyer</Link></li>
            <li><Link href="#" className="hover:text-purple-400 transition-colors">Blog</Link></li>
            <li><Link href="#" className="hover:text-purple-400 transition-colors">İletişim</Link></li>
          </ul>
        </div>

        {/* Kolon 4: Bülten */}
        <div>
          <h4 className="font-bold text-white mb-6">Haberdar Ol</h4>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="E-posta adresiniz" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Abone Ol
            </button>
          </div>
        </div>

      </div>

      {/* Alt Çizgi ve Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <p className="text-gray-600 text-xs">© 2025 Streamers Point. Tüm hakları saklıdır.</p>
        <div className="flex gap-6">
          <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={18} /></Link>
          <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={18} /></Link>
          <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={18} /></Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;