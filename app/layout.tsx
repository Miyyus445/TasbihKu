import type { Metadata, Viewport } from "next";
import { Orbitron, Red_Hat_Display, Commissioner, Amiri } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
});

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-red-hat-display",
});

const commissioner = Commissioner({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-commissioner",
});

const amiri = Amiri({
  weight: "400",
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "TasbihKu",
  description: "Tasbih digital untuk menghitung dzikir",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1557D6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${orbitron.variable} ${redHatDisplay.variable} ${commissioner.variable} ${amiri.variable}`}
    >
      <body className="font-ui antialiased">{children}</body>
    </html>
  );
}
