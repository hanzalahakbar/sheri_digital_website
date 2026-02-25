import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatBtn } from "@/components/common/WhatsAppFloatBtn";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

export const metadata: Metadata = {
  title: {
    default: "Sheri Digital Store — Premium Digital Subscriptions",
    template: "%s | Sheri Digital Store",
  },
  description:
    "Pakistan's trusted marketplace for premium digital subscriptions — AI tools, VPNs, streaming, study resources & more. Instant WhatsApp delivery.",
  keywords: [
    "digital subscriptions",
    "premium accounts",
    "AI tools",
    "VPN",
    "streaming",
    "Pakistan",
    "ChatGPT",
    "Netflix",
    "Spotify",
    "Canva Pro",
  ],
  openGraph: {
    title: "Sheri Digital Store — Premium Digital Subscriptions",
    description:
      "Pakistan's trusted marketplace for premium digital subscriptions at unbeatable prices.",
    type: "website",
    locale: "en_PK",
    siteName: "Sheri Digital Store",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="preconnect" href="https://kvjruuekogxxjzkbayqd.supabase.co" />
        <link rel="dns-prefetch" href="https://kvjruuekogxxjzkbayqd.supabase.co" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-background text-foreground" suppressHydrationWarning>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <TopBar />
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <WhatsAppFloatBtn />
              <ScrollToTop />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
