import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Header } from "@/components/layout/Header";
import { site } from "@/data/site";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: "Agencia de Software en Lima | Páginas Web y Apps | CodexPe",
    template: "%s | CodexPe",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.founder.portfolioUrl }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "agencia de software Lima",
    "desarrollo web Lima",
    "páginas web Lima",
    "creación de páginas web Perú",
    "software a medida Lima",
    "sistemas a medida Perú",
    "apps Android Lima",
    "apps iOS Perú",
    "automatización con IA empresas",
    "CodexPe",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: site.siteUrl,
    siteName: site.name,
    title: "Agencia de Software en Lima | Páginas Web y Apps | CodexPe",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Agencia de Software en Lima | Páginas Web y Apps | CodexPe",
    description: site.description,
  },
  alternates: {
    canonical: "/",
    languages: {
      "es-PE": "/",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-PE"
      className={`${sora.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-text">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="min-w-0 flex-1 bg-white">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
