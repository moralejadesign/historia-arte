import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Geist_Mono, Inter } from "next/font/google";
import { SITE_DESC, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono" });
// Nombres de época en contorno: hace falta una fuente estática, porque en las variables (Inter) los trazos de cada letra se solapan y se ven
const outline = Be_Vietnam_Pro({ subsets: ["latin"], weight: "600", variable: "--font-outline" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESC,
  openGraph: { siteName: SITE_NAME, locale: "es_ES", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${geistMono.variable} ${outline.variable}`}>
      <body>{children}</body>
    </html>
  );
}
