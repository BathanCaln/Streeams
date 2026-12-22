import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import puppeteerCore from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

const supabaseAdmin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

// 🚨 TWITCH DEVELOPER CONSOLE'DAN ALDIĞIN BİLGİLER
const TWITCH_CLIENT_ID = process.env.TWITCH_CLIENT_ID ?? '';
const TWITCH_CLIENT_SECRET = process.env.TWITCH_CLIENT_SECRET ?? ''; 

export async function POST(req: Request) {
  let browser;
  try {
    const { userId, channelLink, platform } = await req.json();

    const getSlug = (url: string) => {
      const parts = url.replace(/\/$/, "").split('/');
      const last = parts[parts.length - 1].split('?')[0].replace('@', '');
      return ["about", "videos", "clips", "schedule"].includes(last.toLowerCase()) ? parts[parts.length - 2] : last;
    };

    const slug = getSlug(channelLink);
    let stats = { 
      followers: 0, 
      isLive: false, 
      peakViewers: 0, 
      profilePic: null as string | null, 
      offlineBanner: null as string | null,
      streamHistory: { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 } 
    };

    // --- TWITCH RESMİ API (HELIX) ---
    if (platform === "Twitch") {
      console.log(`📡 Twitch API Sorgusu (30 Günlük Aktivite): ${slug}`);
      
      const tokenRes = await fetch(`https://id.twitch.tv/oauth2/token?client_id=${TWITCH_CLIENT_ID}&client_secret=${TWITCH_CLIENT_SECRET}&grant_type=client_credentials`, { method: 'POST' });
      const tokenData = await tokenRes.json();
      const accessToken = tokenData.access_token;

      const userRes = await fetch(`https://api.twitch.tv/helix/users?login=${slug}`, {
        headers: { 'Client-ID': TWITCH_CLIENT_ID, 'Authorization': `Bearer ${accessToken}` }
      });
      const userData = await userRes.json();
      if (!userData.data?.[0]) throw new Error("Yayıncı bulunamadı.");
      const twitchUser = userData.data[0];

      // 📺 KRİTİK GÜNCELLEME: 'first=100' ile daha fazla video çekiyoruz
      const [followRes, streamRes, videoRes] = await Promise.all([
        fetch(`https://api.twitch.tv/helix/channels/followers?broadcaster_id=${twitchUser.id}`, { headers: { 'Client-ID': TWITCH_CLIENT_ID, 'Authorization': `Bearer ${accessToken}` } }),
        fetch(`https://api.twitch.tv/helix/streams?user_id=${twitchUser.id}`, { headers: { 'Client-ID': TWITCH_CLIENT_ID, 'Authorization': `Bearer ${accessToken}` } }),
        fetch(`https://api.twitch.tv/helix/videos?user_id=${twitchUser.id}&type=archive&first=100`, { headers: { 'Client-ID': TWITCH_CLIENT_ID, 'Authorization': `Bearer ${accessToken}` } })
      ]);

      const follows = await followRes.json();
      const streams = await streamRes.json();
      const videos = await videoRes.json();

      // 📊 AYLIK AKTİVİTE HESAPLAMA (Son 30 Gün)
      const activity: any = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

      videos.data?.forEach((video: any) => {
        const videoDate = new Date(video.created_at);
        const now = new Date();
        const diffDays = Math.ceil(Math.abs(now.getTime() - videoDate.getTime()) / (1000 * 60 * 60 * 24));
        
        // Filtreyi 7 günden 30 güne çıkardık
        if (diffDays <= 30) {
          const dayName = dayNames[videoDate.getDay()];
          // Süre Ayıklama (Örn: 2h30m -> 2.5 saat)
          const h = parseInt(video.duration.match(/(\d+)h/)?.[1] || "0");
          const m = parseInt(video.duration.match(/(\d+)m/)?.[1] || "0");
          const totalHours = h + (m / 60);
          
          activity[dayName] = Math.round((activity[dayName] + totalHours) * 10) / 10;
        }
      });

      stats = {
        followers: follows.total || 0,
        isLive: streams.data && streams.data.length > 0,
        peakViewers: streams.data?.[0]?.viewer_count || 0,
        profilePic: twitchUser.profile_image_url,
        offlineBanner: twitchUser.offline_image_url || null,
        streamHistory: activity
      };
    } 

    // --- KICK (BOT TARAMASI) ---
    else if (platform === "Kick") {
      if (process.env.NODE_ENV === 'development') {
        const puppeteer = require('puppeteer');
        browser = await puppeteer.launch({ args: ['--no-sandbox'], headless: "new" });
      } else {
        browser = await puppeteerCore.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
      }
      const page = await browser.newPage();
      await page.goto(`https://kick.com/api/v1/channels/${slug}`, { waitUntil: 'networkidle2' });
      const data = JSON.parse(await page.evaluate(() => document.body.innerText));
      stats = {
        followers: Number(data.followersCount) || 0,
        isLive: !!data.livestream,
        peakViewers: data.livestream?.viewer_count || 0,
        profilePic: data.user?.profile_pic || null,
        offlineBanner: data.offline_banner_image?.src || null,
        streamHistory: { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 } 
      };
      await browser.close();
    }

    // 🗄️ VERİTABANI GÜNCELLEME
    await supabaseAdmin.rpc('update_streamer_stats_v3', { 
      target_user_id: userId, 
      new_followers: stats.followers,
      current_viewers: stats.peakViewers,
      is_live: stats.isLive,
      new_profile_pic: stats.profilePic,
      new_offline_banner: stats.offlineBanner
    });

    // Grafik verisini doğrudan tabloya yazıyoruz
    await supabaseAdmin
      .from('users')
      .update({ 
        stream_history: stats.streamHistory, 
        total_xp: stats.followers * 2,
        profile_image_url: stats.profilePic 
      })
      .eq('id', userId);

    return NextResponse.json({ success: true, stats: { ...stats, xp: stats.followers * 2 } });

  } catch (err: any) {
    if (browser) await browser.close();
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}