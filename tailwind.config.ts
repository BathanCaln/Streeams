import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // SENİN EKLEDİĞİN RENKLER (Korundu)
      colors: {
        background: "#050507", 
        card: "#12121A",       
        primary: "#8B5CF6",    
        secondary: "#06B6D4",  
      },
      
      // YENİ: Font Ailesi (Layout.tsx'ten gelen değişkenler)
      fontFamily: {
        sans: ['var(--font-inter)'],
        heading: ['var(--font-outfit)'],
      },

      // YENİ: Özel Arka Planlar
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        // Yıldız dokusu için
        "starfield": "radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 3px)", 
      },

      // YENİ: Animasyon Tanımları (Gezegenler ve Kayan Yazılar için)
      animation: {
        'marquee': 'marquee 25s linear infinite', // Partners bandı için
        'float': 'float 6s ease-in-out infinite', // Uçuşan objeler
        'spin-slow': 'spin 12s linear infinite',  // Yavaş dönen halkalar
        'spin-reverse-3d': 'spin-reverse-3d 15s linear infinite', // Ters dönen 3D halka
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 3s linear infinite', // Hero'daki tarayıcı çizgisi
      },

      // YENİ: Animasyon Keyframe'leri (Hareketin Matematiği)
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'spin-reverse-3d': {
          '0%': { transform: 'rotateX(70deg) rotateY(-10deg) rotateZ(0deg)' },
          '100%': { transform: 'rotateX(70deg) rotateY(-10deg) rotateZ(-360deg)' },
        },
        scan: {
          '0%': { top: '0%', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        }
      },
    },
  },
  plugins: [],
};

export default config;