import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { CursorGlow } from "../components/ui/CursorGlow";
import { CommandPalette } from "../components/ui/CommandPalette";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elayaraja-portfolio-2026.vercel.app"),
  title: {
    template: "%s | Elayaraja G",
    default: "Elayaraja G — Developer Portfolio",
  },
  description:
    "Portfolio of Elayaraja G, a Full-Stack Developer and B.Tech CSE (Applied AI) student building web applications with React, Next.js, Node.js, Express, Firebase, and SQLite.",
  keywords: [
    "Elayaraja G",
    "developer portfolio",
    "React developer",
    "Next.js",
    "Tailwind CSS",
    "Firebase",
    "AI-assisted development",
    "Computer Science student",
    "Tamil Nadu",
    "India",
  ],
  authors: [{ name: "Elayaraja G", url: "https://github.com/darkvex-x" }],
  creator: "Elayaraja G",
  publisher: "Elayaraja G",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Elayaraja G — Developer Portfolio",
    description:
      "Full-Stack Developer & B.Tech CSE (Applied AI) student building web apps with React, Next.js, Express, Firebase, and SQLite.",
    siteName: "Elayaraja G Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elayaraja G — Developer Portfolio",
    description:
      "Full-Stack Developer & B.Tech CSE (Applied AI) student building web apps with React, Next.js, Express, Firebase, and SQLite.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased flex flex-col min-h-screen bg-[#0a0a0a] text-[#ededed]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-accent focus:text-black focus:font-medium"
        >
          Skip to content
        </a>
        <CursorGlow />
        <CommandPalette />
        <Navbar />
        <main id="main-content" className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
