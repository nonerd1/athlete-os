import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda, Figtree, Libre_Franklin, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

// Each theme's faces are self-hosted by next/font. Only Glass (the default) preloads.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"], display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap", preload: false });
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni", axes: ["opsz"], display: "swap", preload: false });
const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-franklin", display: "swap", preload: false });
const rhDisplay = Red_Hat_Display({ subsets: ["latin"], variable: "--font-redhat-display", display: "swap", preload: false });
const rhText = Red_Hat_Text({ subsets: ["latin"], variable: "--font-redhat-text", display: "swap", preload: false });

export const metadata: Metadata = {
  title: { default: "Athlete OS", template: "%s · Athlete OS" },
  description: "Private training dashboard.",
  robots: { index: false, follow: false },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Athlete OS", statusBarStyle: "black-translucent" },
  icons: { apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c131c",
};

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("athlete-os-theme");if(t&&/^(glass|calm|editorial|night)$/.test(t)){document.documentElement.setAttribute("data-theme",t);var c={glass:"#0c131c",calm:"#eef0e8",editorial:"#f4efe4",night:"#050506"}[t];var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",c)}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [archivo, figtree, bodoni, franklin, rhDisplay, rhText].map((f) => f.variable).join(" ");
  return (
    <html lang="en" data-theme="glass" className={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
