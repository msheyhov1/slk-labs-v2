import type { Metadata, Viewport } from "next";
import { Onest, Playfair_Display, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { EditionProvider } from "@/lib/theme";
import { LenisProvider } from "@/components/providers/LenisProvider";

/* Кириллица-комплектные семейства, повторяющие вайб прототипа */
const display = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});
const serif = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist-mono",
  display: "swap",
});
const sans = Geist({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SLK-labs — На краю возможного",
  description:
    "Студия интерактивной веб-инженерии. Моушен, 3D и дизайн-системы для продуктов, которые держат внимание — и держат 60 fps на реальных устройствах.",
  keywords: ["SLK-labs", "веб-инженерия", "моушен-дизайн", "WebGL", "Three.js", "GSAP", "Next.js"],
  authors: [{ name: "SLK-labs" }],
  openGraph: {
    title: "SLK-labs — На краю возможного",
    description: "Студия интерактивной веб-инженерии. Моушен, 3D и дизайн-системы.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        data-edition="nocturne"
        className={`${display.variable} ${serif.variable} ${mono.variable} ${sans.variable}`}
      >
        <EditionProvider>
          <LenisProvider>{children}</LenisProvider>
        </EditionProvider>
      </body>
    </html>
  );
}
