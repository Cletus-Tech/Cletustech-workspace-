import type { Metadata, Viewport } from "next";
import "./globals.css";
import PWARegister from "./pwa-register";

export const metadata: Metadata = {
  title: "Syntax Studio — Your personal coding space",
  description: "Learn programming from the beginning, practise with code and build real projects.",
  applicationName: "Syntax Studio",
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: "Syntax Studio", statusBarStyle: "black-translucent" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#101827", width: "device-width", initialScale: 1, maximumScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PWARegister />{children}</body></html>;
}
