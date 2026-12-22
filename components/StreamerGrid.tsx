"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { ExternalLink, Twitch, Youtube, Trophy } from 'lucide-react';

const StreamerGrid = () => {
  const [streamers, setStreamers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchApprovedStreamers() {
      // SADECE 'approved' olanları çekiyoruz
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .eq('status', 'approved')
        .order('follower_count', { ascending: false });

      if (error) {
        console.error("Yayıncılar çekilemedi:", error);
      } else {
        setStreamers(data || []);
      }
      setLoading(false);
    }

    fetchApprovedStreamers();
  }, []);

  if (loading) return null; // Yüklenirken bir şey göstermiyoruz
  if (streamers.length === 0) return null; // Onaylı kimse yoksa bölüm gizli kalır

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-cyan-400 font-bold tracking-widest text-xs uppercase bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
              Yıldızlar Geçidi
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 text-white">
              ONAYLI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 uppercase">Yayıncılar</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm">
            Platformumuzun kalitesini temsil eden, topluluğuyla fark yaratan içerik üreticileri.
          </p>
        </div>

        {/* YAYINCI KARTLARI GRİD YAPISI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {streamers.map((streamer) => (
            <div 
              key={streamer.id} 
              className="group relative p-[1px] rounded-[2rem] overflow-hidden bg-gradient-to-b from-white/10 to-transparent hover:from-purple-500/50 hover:to-cyan-500/50 transition-all duration-500"
            >
              <div className="bg-[#0A0A0F] rounded-[2rem] p-6 h-full flex flex-col justify-between relative z-10">
                
                {/* İkon ve Platform */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center border border-white/5">
                    {streamer.platform === 'Twitch' ? <Twitch className="text-purple-400" size={24} /> : <Youtube className="text-red-400" size={24} />}
                  </div>
                  <div className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                     <Trophy size={12} className="text-yellow-500" />
                     <span className="text-[10px] font-black text-gray-300 uppercase tracking-tighter">Approved</span>
                  </div>
                </div>

                {/* İsim ve Takipçi */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                    {streamer.full_name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    {Number(streamer.follower_count).toLocaleString()} Takipçi
                  </div>
                </div>

                {/* Kanala Git Butonu */}
                <a 
                  href={streamer.channel_link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-bold hover:bg-white hover:text-black transition-all group/btn"
                >
                  Kanalı İncele <ExternalLink size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Dekoratif Işık */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] pointer-events-none z-0" />
    </section>
  );
};

export default StreamerGrid;