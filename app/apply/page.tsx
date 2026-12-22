"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { Link as LinkIcon, AlertCircle, CheckCircle, AtSign, User } from "lucide-react";

export default function ApplyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    nickname: "",
    platform: "Twitch", // Varsayılan Twitch
    channel_link: "",
  });

  // OTOMATİK NICKNAME ÇEKİCİ
  const extractNickname = (url: string) => {
    try {
      const cleanUrl = url.replace(/\/$/, "");
      const parts = cleanUrl.split('/');
      return parts[parts.length - 1].replace('@', '');
    } catch (e) { return ""; }
  };

  const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    const extracted = extractNickname(url);
    setFormData({ ...formData, channel_link: url, nickname: extracted || formData.nickname });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // 1. Kullanıcı Kontrolü
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert("Lütfen önce giriş yapın.");
        return;
      }

      // 2. BOTU ÇALIŞTIR (API İsteği)
      // Bu adım Twitch/Kick'e gidip gerçek takipçi ve resim verilerini çeker
      const syncResponse = await fetch('/api/sync-stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: user.id, 
          channelLink: formData.channel_link, 
          platform: formData.platform 
        }),
      });

      const syncResult = await syncResponse.json();

      // ❌ Eğer Bot Veri Çekemezse (Hata Burası!)
      if (!syncResult.success) {
        console.error("Bot Hatası:", syncResult.error);
        alert(`Twitch/Kick Verisi Alınamadı: ${syncResult.error}`);
        setLoading(false);
        return;
      }

      // 3. VERİTABANINA KAYDET (Başvuru Tablosu)
      const { error: insertError } = await supabase.from("applications").insert([
        {
          id: user.id,
          full_name: formData.full_name,
          nickname: formData.nickname,
          platform: formData.platform,
          channel_link: formData.channel_link,
          follower_count: syncResult.stats.followers, // Botun çektiği gerçek sayı
          status: 'pending'
        },
      ]);

      if (insertError) throw insertError;

      // ✅ BAŞARILI
      setMessage({ type: 'success', text: 'Başvurunuz başarıyla tamamlandı! Gerçek verileriniz senkronize edildi.' });
      setTimeout(() => router.push("/profile"), 2000);

    } catch (err: any) {
      console.error("Genel Hata:", err);
      alert(`Bir sorun oluştu: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050507] text-white p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-[#12121A]/60 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 uppercase tracking-tighter italic">
            Yayıncı Başvuru Formu
          </h1>
          <p className="text-gray-500 text-xs mt-2 uppercase font-bold tracking-widest">Gerçek verileriniz botlar tarafından doğrulanacaktır</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Ad Soyad Alanı */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 ml-1 uppercase">Ad Soyad</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                required
                type="text"
                placeholder="Adınız Soyadınız"
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-purple-500 outline-none transition-all"
                value={formData.full_name}
                onChange={(e) => setFormData({...formData, full_name: e.target.value})}
              />
            </div>
          </div>

          {/* Platform Seçimi */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 ml-1 uppercase">Platform</label>
            <select 
              className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-4 focus:border-purple-500 outline-none transition-all appearance-none cursor-pointer"
              value={formData.platform}
              onChange={(e) => setFormData({...formData, platform: e.target.value})}
            >
              <option value="Twitch">Twitch</option>
              <option value="Kick">Kick</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 ml-1 uppercase">Kanal Linki</label>
            <div className="relative">
              <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                required
                type="url"
                placeholder="https://twitch.tv/kullaniciadi"
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-purple-500 outline-none transition-all"
                value={formData.channel_link}
                onChange={handleLinkChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 ml-1 uppercase">Sistemdeki Nickname'in</label>
            <div className="relative">
              <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500" size={18} />
              <input 
                required
                type="text"
                readOnly
                className="w-full bg-black/20 border border-cyan-500/20 rounded-xl py-4 pl-12 pr-4 font-mono text-cyan-400 cursor-not-allowed"
                value={formData.nickname}
              />
            </div>
          </div>

          {message && (
            <div className={`p-4 rounded-xl flex items-center gap-3 text-sm font-bold uppercase ${
              message.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              {message.text}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-wait"
          >
            {loading ? "VERİLER DOĞRULANIYOR..." : "BAŞVURUYU TAMAMLA"}
          </button>
        </form>
      </div>
    </main>
  );
}