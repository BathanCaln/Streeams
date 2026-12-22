"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { CheckCircle, XCircle, ExternalLink, Users, Search, Clock, Check, X } from "lucide-react";

export default function AdminPanel() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending"); // Varsayılan sekme: Bekleyenler

  // 1. Başvuruları Veritabanından Çek
  const fetchApplications = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("SUPABASE HATASI:", error.message);
    }
    
    if (data) {
      setApplications(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // 2. Başvuruyu Onayla veya Reddet
  const handleStatusUpdate = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('applications')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      alert("Güncelleme hatası: " + error.message);
    } else {
      fetchApplications(); // Listeyi yenile
    }
  };

  // 3. Filtreleme Mantığı
  const filteredApps = applications.filter(app => app.status === activeTab);

  if (loading) return (
    <div className="min-h-screen bg-[#050507] text-white flex items-center justify-center font-bold tracking-widest uppercase">
      Panel Yükleniyor...
    </div>
  );

  return (
    <main className="min-h-screen bg-[#050507] text-white p-4 md:p-10">
      <div className="max-w-6xl mx-auto">
        
        {/* ÜST BİLGİ ALANI */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              YÖNETİCİ PANELİ
            </h1>
            <p className="text-gray-500 text-sm mt-1">İşlemleri kategorilere göre yönetebilirsiniz.</p>
          </div>
          <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-3">
            <Users className="text-purple-400" size={20} />
            <span className="font-bold">{applications.length} Toplam Başvuru</span>
          </div>
        </div>

        {/* SEKME MENÜSÜ (TABS) */}
        <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10 mb-8 w-fit">
          {[
            { id: 'pending', label: 'Bekleyenler', icon: Clock, color: 'text-yellow-400' },
            { id: 'approved', label: 'Onaylananlar', icon: Check, color: 'text-green-400' },
            { id: 'rejected', label: 'Reddedilenler', icon: X, color: 'text-red-400' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                ? 'bg-white/10 text-white shadow-lg' 
                : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <tab.icon size={16} className={activeTab === tab.id ? tab.color : ''} />
              {tab.label}
              <span className="ml-1 opacity-50">
                ({applications.filter(a => a.status === tab.id).length})
              </span>
            </button>
          ))}
        </div>

        {/* LİSTE ALANI */}
        <div className="grid gap-4">
          {filteredApps.map((app) => (
            <div key={app.id} className="bg-[#12121A]/50 border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 hover:border-white/10 transition-all">
              
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{app.full_name}</h3>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="text-purple-400 font-bold">{app.platform}:</span> 
                    {app.follower_count} Takipçi
                  </span>
                  <a href={app.channel_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-cyan-400 hover:underline">
                    Kanala Git <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              {/* BUTONLAR (Sadece Bekleyenlerde Çıkar veya Duruma Göre Değişir) */}
              <div className="flex items-center gap-3">
                {activeTab !== 'approved' && (
                  <button 
                    onClick={() => handleStatusUpdate(app.id, 'approved')}
                    className="flex items-center gap-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm font-bold border border-green-500/20 transition-all"
                  >
                    <CheckCircle size={18} /> Onayla
                  </button>
                )}
                {activeTab !== 'rejected' && (
                  <button 
                    onClick={() => handleStatusUpdate(app.id, 'rejected')}
                    className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm font-bold border border-red-500/20 transition-all"
                  >
                    <XCircle size={18} /> Reddet
                  </button>
                )}
              </div>

            </div>
          ))}

          {/* BOŞ LİSTE GÖRÜNÜMÜ */}
          {filteredApps.length === 0 && (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <Search size={48} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-500 font-medium">Bu kategoride başvuru bulunmuyor.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}