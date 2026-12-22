import type { Metadata, Viewport } from "next"; // Viewport eklendi
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

// themeColor buraya taşındı (Uyarıyı bu çözer)
export const viewport: Viewport = {
  themeColor: "#050507",
};

export const metadata: Metadata = {
  title: {
    default: "Streamers Point | İçerik Ekosistemi",
    template: "%s | Streamers Point"
  },
  description: "Yayıncılar ve markalar için yapay zeka destekli yeni nesil işbirliği platformu.",
  keywords: ["yayıncı", "marka", "işbirliği", "twitch", "youtube", "sponsorluk"],
  authors: [{ name: "Streamers Point Team" }],
  creator: "Streamers Point",
  // themeColor buradan sildik
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://streamerspoint.com",
    title: "Streamers Point | Geleceğe Katıl",
    description: "Markalar ve yayıncılar için en gelişmiş ekosistem.",
    siteName: "Streamers Point",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-[#050507] text-white`}>
        {children}
      </body>
    </html>
  );
}