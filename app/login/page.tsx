"use client";

import { useState } from "react";
import Link from 'next/link';
import { Mail, Lock, ArrowLeft, Github } from 'lucide-react';
import { supabase } from "@/lib/supabaseClient"; // Bağlantı dosyamız
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  
  // Form verilerini tutacak kutular (State)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // --- GİRİŞ YAPMA FONKSİYONU ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("Hata: " + error.message);
    } else {
      setMessage("Giriş başarılı! Yönlendiriliyorsunuz...");
      router.push("/"); // Ana sayfaya gönder
    }
    setLoading(false);
  };

  // --- KAYIT OLMA FONKSİYONU --- (Test için lazım)
  const handleSignUp = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage("Hata: " + error.message);
    } else {
      setMessage("Kayıt başarılı! E-postanı kontrol et.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#050507]">
      
      {/* --- ARKA PLAN EFEKTLERİ (Aynı Kalıyor) --- */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-starfield opacity-40" />
      </div>
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="shooting-star" style={{ top: '10%', left: '10%', animationDelay: '2s' }} />
         <div className="shooting-star" style={{ top: '60%', left: '80%', animationDelay: '5s' }} />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-900/20 blur-[100px] pointer-events-none z-0" />

      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors z-20 group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Ana Sayfaya Dön</span>
      </Link>

      {/* --- LOGIN KARTI --- */}
      <div className="w-full max-w-md bg-[#12121A]/60 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl relative z-10 hover:border-purple-500/30 transition-all duration-500">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center font-bold text-white text-2xl mx-auto mb-6 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            SP
          </div>
          <h1 className="text-3xl font-bold mb-2 text-white">Tekrar Hoşgeldiniz</h1>
          <p className="text-gray-400 text-sm">Hesabınıza giriş yapın ve yönetmeye başlayın.</p>
        </div>

        {/* Bilgilendirme Mesajı (Hata veya Başarı) */}
        {message && <p className="text-center text-sm mb-4 text-purple-400">{message}</p>}

        <form className="space-y-6" onSubmit={handleLogin}>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">E-posta</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors"><Mail size={20} /></div>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@email.com" 
                className="w-full bg-[#050507]/50 border border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:bg-[#050507]/80 transition-all placeholder:text-gray-600" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-medium text-gray-300">Şifre</label>
              <Link href="#" className="text-xs text-purple-400 hover:text-purple-300 transition-colors">Şifremi unuttum?</Link>
            </div>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors"><Lock size={20} /></div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-[#050507]/50 border border-gray-700 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:bg-[#050507]/80 transition-all placeholder:text-gray-600" 
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-bold text-white hover:opacity-90 transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(139,92,246,0.3)] active:scale-95 disabled:opacity-50"
            >
              {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
            </button>
            
            {/* Henüz kullanıcın olmadığı için Kayıt Ol butonu ekledim */}
            <button 
              type="button"
              onClick={handleSignUp}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Hesabın yok mu? <span className="text-purple-400 font-bold underline">Kayıt Ol</span>
            </button>
          </div>
        </form>

        <div className="flex items-center gap-4 my-8">
          <div className="h-[1px] bg-white/10 flex-1" />
          <span className="text-gray-500 text-xs uppercase tracking-wider">veya</span>
          <div className="h-[1px] bg-white/10 flex-1" />
        </div>

        <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium text-gray-300 hover:text-white group">
          <Github size={20} className="group-hover:text-white transition-colors" />
          GitHub ile devam et
        </button>

      </div>
    </main>
  );
}