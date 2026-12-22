"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, UserCircle, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    // 1. Supabase Auth ile Kullanıcı Oluşturma
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          full_name: formData.fullName,
          display_name: formData.username
        }
      }
    });

    if (authError) {
      setMessage({ type: 'error', text: authError.message });
      setLoading(false);
      return;
    }

    if (authData.user) {
      // 2. Kendi 'users' tablomuza detaylı bilgileri ekliyoruz
      const { error: dbError } = await supabase.from('users').insert([
        {
          id: authData.user.id,
          full_name: formData.fullName,
          username: formData.username,
          contact_email: formData.email,
          balance: 0,
          level: 1
        }
      ]);

      if (dbError) {
        console.error("DB Hatası:", dbError.message);
        setMessage({ type: 'error', text: "Hesap oluşturuldu ama profil bilgileri kaydedilemedi." });
      } else {
        setMessage({ type: 'success', text: "Hesabın başarıyla oluşturuldu! Başvuru sayfasına yönlendiriliyorsun..." });
        // Kayıttan hemen sonra başvuru formuna gönderiyoruz ki süreç kopmasın
        setTimeout(() => router.push("/apply"), 2000);
      }
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#050507] text-white flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Arka Plan Dekorasyonu */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-600/10 blur-[120px] rounded-full" />

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#12121A]/80 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl">
          
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 italic">
              YENİ ÜYELİK
            </h1>
            <p className="text-gray-500 text-sm mt-2">Yayıncı ekosistemine ilk adımı at.</p>
          </div>

          {message && (
            <div className={`p-4 rounded-2xl mb-6 border flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${
              message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
            }`}>
              {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              <p className="text-xs font-bold">{message.text}</p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            {/* Ad Soyad */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">Ad Soyad</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                <input 
                  required
                  type="text"
                  placeholder="Can Yılmaz"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:border-purple-500/50 focus:bg-white/[0.05] outline-none transition-all text-sm"
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
            </div>

            {/* Kullanıcı Adı */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">Yayıncı Adı</label>
              <div className="relative">
                <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                <input 
                  required
                  type="text"
                  placeholder="can_live"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:border-cyan-500/50 focus:bg-white/[0.05] outline-none transition-all text-sm"
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
              </div>
            </div>

            {/* E-posta */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">E-Posta Adresi</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                <input 
                  required
                  type="email"
                  placeholder="can@example.com"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:border-purple-500/50 focus:bg-white/[0.05] outline-none transition-all text-sm"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* Şifre */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">Şifre</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                <input 
                  required
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:border-cyan-500/50 focus:bg-white/[0.05] outline-none transition-all text-sm"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 mt-4 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl font-black text-xs uppercase tracking-[0.2em] text-white shadow-xl shadow-purple-500/20 hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? "Sistem Hazırlanıyor..." : "Kayıt Ol ve Başla"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-xs">
              Zaten hesabın var mı?{" "}
              <Link href="/login" className="text-cyan-400 font-bold hover:underline">Giriş Yap</Link>
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}