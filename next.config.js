/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Puppeteer ve Chromium'u sunucu tarafında sorunsuz çalıştırmak için dışarıda tut
  experimental: {
    serverComponentsExternalPackages: ['puppeteer-core', '@sparticuz/chromium'],
  },

  // 2. Webpack'e bu paketleri tarayıcı tarafına paketlememesini söyle (Hata önleyici)
  webpack: (config) => {
    config.externals.push({
      'puppeteer-core': 'commonjs puppeteer-core',
      '@sparticuz/chromium': 'commonjs @sparticuz/chromium',
    });
    return config;
  },

  // 3. Kick ve Twitch'ten gelen profil resimlerinin gösterilmesine izin ver
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'files.kick.com', // Kick sunucusu
      },
      {
        protocol: 'https',
        hostname: 'static-cdn.jtvnw.net', // Twitch sunucusu
      },
    ],
  },
}

module.exports = nextConfig