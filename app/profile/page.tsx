"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { 
  Trophy, ShieldCheck, AtSign, Users, Activity, 
  Star as StarIcon, Wallet, Compass, Zap, Crown, Ghost, Flame, 
  Moon, Clock, ExternalLink 
} from "lucide-react";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false); 
  const router = useRouter();

  // RÜTBE HESAPLAMA MOTORU
  const getRankInfo = (xp: number) => {
    const currentXP = Number(xp) || 0; 
    if (currentXP >= 200000) return { title: "PURPLE LEGEND", icon: <Flame size={14} />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30", next: 500000 };
    if (currentXP >= 75000) return { title: "CYAN PHANTOM", icon: <Ghost size={14} />, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", next: 200000 };
    if (currentXP >= 25000) return { title: "GOLDEN ELITE", icon: <Crown size={14} />, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30", next: 75000 };
    if (currentXP >= 5000) return { title: "SILVER STRIKER", icon: <Zap size={14} />, color: "text-gray-300", bg: "bg-gray-500/10", border: "border-gray-500/30", next: 25000 };
    return { title: "BRONZE VOYAGER", icon: <Compass size={14} />, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", next: 5000 };
  };

  // ANLIK VERİ SENKRONİZASYONU
  const syncLiveStats = async (userId: string, link: string, platform: string) => {
    if (isSyncing) return;
    setIsSyncing(true);

    try {
      const res = await fetch('/api/sync-stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, channelLink: link, platform }),
      });
      const data = await res.json();
      
      if (data.success && data.stats) {
        setProfile((prev: any) => {
          if (!prev) return prev;
          const newFollowers = Number(data.stats.followers) || 0;
          const newXP = newFollowers * 2;
          
          return {
            ...prev,
            follower_count: newFollowers,
            xp: newXP,
            total_xp: newXP,
            isLive: data.stats.isLive,
            peakViewers: Math.max(prev?.peakViewers || 0, data.stats.peakViewers || 0),
            profile_image_url: data.stats.profilePic || prev?.profile_image_url,
            offline_banner: data.stats.offlineBanner || prev?.offline_banner,
            streamHistory: data.stats.streamHistory || prev?.streamHistory,
            rank: getRankInfo(newXP)
          };
        });
      }
    } catch (err) {
      console.error("Senkronizasyon hatası:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    async function getProfileData() {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) { router.push("/login"); return; }

      const [userRes, appRes] = await Promise.all([
        supabase.from('users').select('*').eq('id', user.id).single(),
        supabase.from('applications').select('*').eq('id', user.id).single()
      ]);

      if (!appRes.data || appRes.data.status !== 'approved') {
        router.push("/apply/status");
        return;
      }

      const channelSlug = appRes.data?.channel_link?.split('/').filter(Boolean).pop()?.replace('@', '');
      const followers = Number(appRes.data?.follower_count) || 0;
      const currentXP = userRes.data?.total_xp || (followers * 2);

      setProfile({
        ...userRes.data,
        fullName: appRes.data?.full_name || "Yayıncı",
        nickname: channelSlug || appRes.data?.nickname || userRes.data?.username,
        follower_count: followers,
        xp: currentXP,
        total_xp: currentXP,
        isLive: false,
        peakViewers: userRes.data?.peak_viewers || 0,
        rank: getRankInfo(currentXP),
        offline_banner: userRes.data?.offline_banner_url,
        streamHistory: userRes.data?.stream_history || { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 }
      });

      setLoading(false);

      if (appRes.data && !isSyncing) {
        syncLiveStats(user.id, appRes.data.channel_link, appRes.data.platform);
      }
    }
    getProfileData();
  }, [router]);

  if (loading || !profile) return (
    <div className="min-h-screen bg-[#050507] text-white flex items-center justify-center font-black animate-pulse uppercase tracking-[0.3em]">
      İstatistikler Doğrulanıyor...
    </div>
  );

  return (
    <main className="min-h-screen bg-[#050507] text-white p-6 md:p-12 relative overflow-hidden">
      
      {!profile.isLive && profile.offline_banner && (
        <div className="absolute top-0 left-0 w-full h-[600px] -z-20 opacity-30">
          <img src={profile.offline_banner} className="w-full h-full object-cover blur-3xl scale-110" alt="" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050507]/80 to-[#050507]" />
        </div>
      )}

      <div className="max-w-6xl mx-auto z-10 relative">
        
        <div className="flex flex-col md:flex-row gap-8 mb-16 items-center">
          <div className="relative group">
            <div className={`absolute -inset-2 rounded-[2.8rem] blur transition duration-1000 ${
              profile.isLive ? "bg-red-500 animate-pulse opacity-70" : "bg-purple-600/20"
            }`}></div>
            
            <div className={`relative w-44 h-44 bg-[#0A0A0F] rounded-[2.5rem] flex items-center justify-center border overflow-hidden transition-all duration-500 ${
              profile.isLive ? "border-red-500/50 scale-105" : "border-white/5"
            }`}>
               {profile.profile_image_url ? (
                 <img src={profile.profile_image_url} alt="PP" className="w-full h-full object-cover" />
               ) : (
                 <span className="text-7xl font-black">{profile.nickname?.charAt(0).toUpperCase()}</span>
               )}

               <div className={`absolute bottom-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase shadow-2xl border ${
                 profile.isLive ? "bg-red-600 border-red-400 animate-bounce" : "bg-gray-800 border-white/10 text-gray-400"
               }`}>
                  {profile.isLive ? "Canlı" : <><Moon size={10} /> Çevrimdışı</>}
               </div>
            </div>
          </div>

          <div className="text-center md:text-left space-y-4">
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase leading-none">{profile.fullName}</h1>
                <div className="bg-cyan-500/10 p-2 rounded-xl border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                   <ShieldCheck className="text-cyan-400" size={28} />
                </div>
             </div>
             
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <p className="text-cyan-400 font-mono text-2xl font-bold flex items-center gap-2">
                   <AtSign size={20} className="opacity-50" /> {profile.nickname}
                </p>
                <span className={`${profile.rank.bg} ${profile.rank.color} ${profile.rank.border} px-4 py-1.5 rounded-xl text-xs font-black border uppercase shadow-lg flex items-center gap-2`}>
                   {profile.rank.icon} {profile.rank.title}
                </span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <QuickStat icon={<Users className="text-purple-400" />} label="Takipçi" value={profile.follower_count} color="purple" />
          <QuickStat icon={<StarIcon className="text-cyan-400" />} label="Abone" value={profile.subscribers || 0} color="cyan" />
          <QuickStat icon={<Activity className={profile.isLive ? "text-red-500 animate-pulse" : "text-gray-500"} />} label={profile.isLive ? "Anlık" : "Peak"} value={profile.peakViewers} color="orange" />
          <QuickStat icon={<Trophy className="text-green-400" />} label="Toplam XP" value={profile.xp} color="green" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 bg-[#12121A]/40 border border-white/5 p-10 rounded-[3rem] backdrop-blur-md">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-10 flex items-center gap-3">
              <Activity size={18} className="text-cyan-500" /> Aylık Yayın Aktivitesi
            </h3>
            
            <div className="flex items-end justify-between h-64 gap-4">
              {(() => {
                const historyEntries = Object.entries(profile.streamHistory || {});
                const historyValues = historyEntries.map(([_, v]) => Number(v) || 0);
                
                // 🚀 AYLIK KALİBRASYON: 40 saati (İdeal aylık hedef) baz alıyoruz
                // Eğer yayıncı 40 saatten fazla yayın yaptıysa tavan dinamik olarak artar.
                const monthlyBaseline = 40; 
                const dynamicMax = Math.max(monthlyBaseline, ...historyValues);
                
                return historyEntries.map(([day, hours]: any) => {
                  const h = Number(hours) || 0;
                  const calculatedHeight = (h / dynamicMax) * 100;
                  // Yayın varsa en az %6 boy vererek veriyi hissettiriyoruz
                  const finalHeight = h > 0 ? Math.max(calculatedHeight, 6) : 0;

                  return (
                    <div key={day} className="flex-1 flex flex-col items-center gap-4 group h-full justify-end">
                      <div className="relative w-full h-full bg-white/5 rounded-2xl overflow-hidden flex flex-col justify-end">
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-black/40 backdrop-blur-sm">
                           <span className="text-[10px] font-black text-cyan-400">{h.toFixed(1)}s</span>
                        </div>
                        <div 
                          className="w-full bg-gradient-to-t from-purple-600 via-cyan-500 to-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-1000 ease-out"
                          style={{ height: `${finalHeight}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-black text-gray-600 uppercase tracking-tighter">{day}</span>
                    </div>
                  );
                });
              })()}
            </div>
          </div>

          <div className="flex flex-col gap-8">
             <div className="bg-[#12121A]/40 border border-white/5 p-10 rounded-[3rem]">
                <div className="flex justify-between items-end mb-6">
                  <div className="flex items-center gap-2">
                    <span className={profile.rank.color}>{profile.rank.icon}</span>
                    <span className="text-white font-black text-sm italic">{profile.rank.title}</span>
                  </div>
                  <span className="text-cyan-400 font-black text-xs">%{Math.min(((profile.xp / profile.rank.next) * 100), 100).toFixed(0)}</span>
                </div>
                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-cyan-400 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(6,182,212,0.4)]" style={{ width: `${Math.min((profile.xp / profile.rank.next) * 100, 100)}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 mt-4 text-center font-bold uppercase tracking-tighter">
                   Sonraki: <span className="text-white">{(profile.rank.next - profile.xp).toLocaleString()} XP</span>
                </p>
             </div>

             <div className="bg-gradient-to-br from-purple-600/10 to-white/[0.02] border border-white/5 p-10 rounded-[3rem] group">
                <Wallet className="text-purple-400 mb-6" size={32} />
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Cüzdan Bakiyesi</p>
                <h2 className="text-4xl font-black text-white italic tracking-tighter">
                   {profile.balance?.toLocaleString('tr-TR')} <span className="text-sm font-normal text-gray-500 italic">TL</span>
                </h2>
                <button className="w-full mt-8 py-4 bg-white/5 hover:bg-white hover:text-black border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500">
                   Ödeme Talebi
                </button>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function QuickStat({ icon, label, value, color }: any) {
  const colors: any = {
    purple: "hover:border-purple-500/40 bg-purple-500/5 shadow-purple-500/5",
    cyan: "hover:border-cyan-500/40 bg-cyan-500/5 shadow-cyan-500/5",
    orange: "hover:border-orange-500/40 bg-orange-500/5 shadow-orange-500/5",
    green: "hover:border-green-500/40 bg-green-500/5 shadow-green-500/5"
  };

  return (
    <div className={`p-8 rounded-[2.5rem] border border-white/5 transition-all hover:-translate-y-2 duration-500 group ${colors[color]} shadow-xl`}>
      <div className="mb-4 transform group-hover:scale-110 transition-transform duration-500">{icon}</div>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2">{label}</p>
      <h4 className="text-3xl font-black text-white leading-none tracking-tighter italic">
        {(Number(value) || 0).toLocaleString('tr-TR')}
      </h4>
    </div>
  );
}