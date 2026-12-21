import type { Metadata } from "next";

// El panel se instala como app en el celular (PWA).
export const metadata: Metadata = {
  title: "Invitados · Alma & Lucas",
  manifest: "/admin.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Invitados A&L", statusBarStyle: "default" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
