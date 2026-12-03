import type { Metadata } from "next";
import { Barlow_Condensed, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAMYCAP Outdoor | Gorros, Gorras y Sombreros — Tienda Oficial",
  description:
    "Catálogo especializado en gorras trail running, gorras urbanas, beanies de lana merino y sombreros trekking con protección UPF 50+. Envío express 24h a todo el Perú.",
  keywords: [
    "gorros gorras y sombreros",
    "gorras outdoor peru",
    "gorras trail running",
    "sombreros trekking UPF 50+",
    "beanies lana merino",
    "SAMYCAP",
  ],
  authors: [{ name: "Edgard" }],
  creator: "Edgard",
  openGraph: {
    type: "website",
    locale: "es_PE",
    title: "SAMYCAP Outdoor | Gorros, Gorras y Sombreros",
    description:
      "Equipamiento técnico para tu cabeza: secado rápido, protección solar UPF 50+ y diseño versátil para montaña y ciudad.",
    siteName: "SAMYCAP Store",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${barlow.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-[#333332] antialiased selection:bg-[#ff6b00]/20 selection:text-[#1e1e1e]">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
