import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060A12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kazevel-web.vercel.app"),
  title: "Kazevel OS & Kazevel Air · GreSoft Automotive",
  description:
    "Cabina deportiva digital para radios Android y app móvil compañera inalámbrica. Descargas gratuitas, 9 temas adaptables, navegación integrada, modo Valet y soporte oficial.",
  keywords: [
    "Kazevel OS",
    "Kazevel Air",
    "GreSoft Automotive",
    "launcher Android auto",
    "cabina digital",
    "Ecuador",
  ],
  icons: {
    icon: "/brand/kazevel_os_logo.png",
    apple: "/brand/kazevel_os_logo.png",
  },
  openGraph: {
    title: "Kazevel OS & Kazevel Air",
    description:
      "La cabina deportiva digital para tu vehículo y su enlace inalámbrico de bolsillo. Desarrollado por GreSoft Automotive.",
    type: "website",
    locale: "es_EC",
    images: [
      {
        url: "/brand/kazevel_identity_banner.png",
        width: 1600,
        height: 740,
        alt: "Sistema de Identidad Unificado Kazevel OS y Kazevel Air",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#060A12] text-slate-100 selection:bg-[#00E5FF]/30 selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
