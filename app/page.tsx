// app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Stats from "@/components/Stats";
import StreamerGrid from "@/components/StreamerGrid"; // YENİ: Onaylı yayıncıların listesi
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Roadmap from "@/components/Roadmap";
import Team from "@/components/Team"; 
import FAQ from "@/components/FAQ"; 
import Testimonials from "@/components/Testimonials"; 
import CTA from "@/components/CTA"; 
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* --- SİSTEM ÖNYÜKLEYİCİ --- */}
      <LoadingScreen />

      {/* --- SABİT UZAY ARKA PLANI --- */}
      <div className="fixed inset-0 z-[-1] bg-[#050507]">
         <div className="absolute inset-0 bg-starfield opacity-40" />
         
         <div className="shooting-star" style={{ top: '10%', left: '15%', animationDelay: '0s' }} />
         <div className="shooting-star" style={{ top: '30%', left: '80%', animationDelay: '3s' }} />
         <div className="shooting-star" style={{ top: '70%', left: '40%', animationDelay: '7s' }} />
         <div className="shooting-star" style={{ top: '90%', left: '10%', animationDelay: '10s' }} />
         
         <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />
         <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <Navbar />
      
      {/* --- İÇERİK BÖLÜMLERİ --- */}
      <div className="relative z-10 space-y-0"> 
        
        <Hero />
        
        {/* Sponsorlar bandı (Sabit/Manuel) */}
        <Partners /> 
        
        {/* Canlı İstatistikler (Supabase'den 'approved' sayısını çeker) */}
        <Stats />

        {/* YENİ: Onaylı Yayıncı Vitrini (Supabase'den 'approved' yayıncıları listeler) */}
        <StreamerGrid />
        
        <Services />
        
        <Pricing />  
        
        <Roadmap />
        
        <Team /> 
        
        <FAQ />
        
        <Testimonials /> 

        <CTA />
        
        <Contact />
      </div>
      
      <Footer />
      
      <BackToTop />
      
    </main>
  );
}