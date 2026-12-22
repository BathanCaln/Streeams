"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Link from 'next/link';
import { ArrowRight, Zap, Globe, User, LogOut, LayoutGrid } from 'lucide-react'; // LayoutGrid ikonu eklendi
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/"); // Çıkış yapınca ana sayfaya at
    router.refresh(); 
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#050507]/40 border-b border-white/5 supports-[backdrop-filter]:bg-[#050507]/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* --- LOGO --- */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-xl blur-lg opacity-40 group-hover:opacity-80 group-hover:blur-xl transition-all duration-500" />
            <div className="relative w-full h-full bg-[#0A0A10]/80 border border-white/10 rounded-xl flex items-center justify-center overflow-hidden group-hover:border-white/30 transition-colors backdrop-blur-sm">
               <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <Zap size={20} className="text-white relative z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" fill="currentColor" />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg text-white tracking-tight group-hover:text-gray-200 transition-colors font-heading">
              STREAMERS
            </span>
            <span className="font-bold text-xs tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 uppercase">
              POINT
            </span>
          </div>
        </Link>

        {/* --- MENÜ LİNKLERİ --- */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300 font-medium">
          <Link href="#services" className="hover:text-white transition-all">Hizmetler</Link>
          <Link href="#stats" className="hover:text-white transition-all">Yayıncılar</Link>
          <Link href="#roadmap" className="hover:text-white transition-all">Yol Haritası</Link>
          <Link href="#faq" className="hover:text-white transition-all">SSS</Link>
        </div>

        {/* --- SAĞ TARAF --- */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-500 border-r border-white/10 pr-6">
            <Globe size={14} className="text-gray-600" />
            <span className="text-white cursor-pointer hover:text-cyan-400 transition-colors">TR</span>
            <span className="text-gray-600">|</span>
            <span className="cursor-pointer hover:text-white transition-colors">EN</span>
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              {/* --- ADMİN PANELİ LİNKİ (Sadece senin mailine özel) --- */}
              {user.email === "batuhancalnn@gmail.com" && (
                <Link 
                  href="/admin" 
                  className="flex items-center gap-1.5 text-yellow-500 hover:text-yellow-400 text-xs font-bold border border-yellow-500/20 bg-yellow-500/5 px-3 py-1.5 rounded-lg transition-all"
                >
                  <LayoutGrid size={14} />
                  ADMİN
                </Link>
              )}

              <Link 
                href="/profile" 
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm font-bold"
              >
                <User size={18} className="text-purple-400" />
                Profilim
              </Link>
              <button 
                onClick={handleSignOut}
                className="p-2.5 rounded-xl border border-white/5 bg-white/5 hover:bg-red-500/10 hover:border-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                title="Çıkış Yap"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link 
              href="/login" 
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600/80 to-cyan-600/80 hover:from-purple-500 hover:to-cyan-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all border border-white/10 shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:scale-105"
            >
              Giriş Yap
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;