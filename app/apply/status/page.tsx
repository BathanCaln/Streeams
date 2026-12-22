"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { Timer, CheckCircle, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function StatusPage() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected' | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function checkStatus() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }

      const { data } = await supabase.from('applications').select('status').eq('id', user.id).single();
      
      if (data) {
        setStatus(data.status);
        // Eğer admin onayladıysa kullanıcıyı otomatik profile gönder
        if (data.status === 'approved') {
          router.push("/profile");
        }
      }
    }
    checkStatus();
    
    // Her 10 saniyede bir durumu kontrol et
    const interval = setInterval(checkStatus, 10000);
    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="min-h-screen bg-[#050507] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Arka Plan Işıkları */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] -z-10" />

      <div className="max-w-md w-full text-center space-y-8 bg-[#12121A]/60 p-12 rounded-[3rem] border border-white/5 backdrop-blur-xl shadow-2xl">
        
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full animate-pulse" />
          <div className="relative bg-black/40 p-6 rounded-full border border-cyan-500/30">
            <Timer className="text-cyan-400 animate-spin-slow" size={48} />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-black italic tracking-tighter uppercase leading-tight">
            Koordinatlar <br /> <span className="text-cyan-400">Doğrulanıyor!</span>
          </h1>
          <p className="text-gray-500 text-sm font-medium leading-relaxed">
            Başvurun admin panelimize ulaştı. Botlarımız verilerini analiz ederken lütfen beklemede kal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 py-6">
           <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 text-left">
              <Clock className="text-purple-400" size={20} />
              <div>
                 <p className="text-[10px] font-black uppercase text-gray-500">Durum</p>
                 <p className="text-xs font-bold text-white uppercase tracking-widest">İnceleme Altında</p>
              </div>
           </div>
        </div>

        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} /> Ana Üsse Dön
        </Link>
      </div>
    </main>
  );
}