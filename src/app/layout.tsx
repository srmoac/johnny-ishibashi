import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/motion/Preloader";
import Cursor from "@/components/motion/Cursor";
import MotionProvider from "@/components/motion/MotionProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import Casca from "@/demo/Casca";
import "@/marca/marca.css";
import "@/demo/demo.css";

// Fontes hospedadas no próprio site (sem depender do Google na hora do build).
const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans-local",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/playfair-display-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/playfair-display-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../fonts/playfair-display-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../fonts/playfair-display-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-serif-local",
  display: "swap",
});

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Johnny Ishibashi (versão de teste)",
  description: "Três décadas de excelência em interpretação simultânea e consecutiva, conectando culturas nos maiores palcos do mundo.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#004B23" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `if(matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]calmo=1/.test(location.search))document.documentElement.setAttribute('data-calmo','');var m=/[?&]lento=(\\d+)/.exec(location.search);if(m){window.__lento=+m[1];var v=new WeakSet,q=function(){document.getAnimations().forEach(function(a){if(!v.has(a)){v.add(a);a.playbackRate=1/m[1]}});requestAnimationFrame(q)};q()}` }} />
      </head>
      <body className="ji">
        <noscript>
          <style>{`.pre{display:none}.mask .w>span,[data-r],.tl-it,.spec li,.gi,.lk{opacity:1!important;transform:none!important}.strips{display:none}`}</style>
        </noscript>
        <LanguageProvider>
          <MotionProvider>
            <Casca topo={<><Preloader /><Cursor /><Header /></>} rodape={<Footer />}>{children}</Casca>
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
