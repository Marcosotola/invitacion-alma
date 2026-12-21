import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/great-vibes/400.css";
import "./globals.css";
import { wedding } from "@/config/wedding";

export const metadata: Metadata = {
  title: `${wedding.shortNames} · Nuestra boda`,
  description: `${wedding.dateText}. Te esperamos.`,
  openGraph: {
    title: `${wedding.shortNames} · Nuestra boda`,
    description: `${wedding.dateText}. Te esperamos.`,
    images: ["/img/invitacion.jpg"],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f6f1e9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="antialiased">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
