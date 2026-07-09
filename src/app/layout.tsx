import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sameera T | AI & Data Science Student | Full Stack Developer",
  description:
    "Portfolio of Sameera T — B.Tech AI & Data Science student at Sri Eshwar College of Engineering. Building real-world solutions with Python, React, Node.js, and Machine Learning.",
  keywords: [
    "Sameera T",
    "AI Data Science",
    "Full Stack Developer",
    "MERN Stack",
    "Python Developer",
    "React Developer",
    "Sri Eshwar College of Engineering",
    "Portfolio",
    "BlinkSense",
    "SkillSwap",
    "Computer Vision",
    "Machine Learning",
  ],
  authors: [{ name: "Sameera T" }],
  creator: "Sameera T",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sameera-t.dev",
    title: "Sameera T | AI & Data Science Student | Full Stack Developer",
    description:
      "Building intelligent systems and full-stack web applications. B.Tech AI & DS student at Sri Eshwar College of Engineering.",
    siteName: "Sameera T Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sameera T | AI & Data Science | Full Stack Developer",
    description:
      "Building intelligent systems and full-stack web applications. B.Tech AI & DS student at Sri Eshwar College of Engineering.",
    creator: "@sameera-t",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
