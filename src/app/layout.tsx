import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://darkvex-x.github.io"),
  title: {
    template: "%s | Elayaraja G",
    default: "Elayaraja G — Developer Portfolio",
  },
  description:
    "Portfolio of Elayaraja G, a Computer Science Student & AI-Assisted Developer. Building practical web applications with React, Next.js, Tailwind CSS, Firebase, and GenAI.",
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
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Elayaraja G — Developer Portfolio",
    description:
      "Portfolio of Elayaraja G, a Computer Science Student & AI-Assisted Developer.",
    siteName: "Elayaraja G Portfolio",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Elayaraja G — Developer Portfolio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elayaraja G — Developer Portfolio",
    description:
      "Portfolio of Elayaraja G, a Computer Science Student & AI-Assisted Developer.",
    images: ["/opengraph-image.png"],
    creator: "@darkvex_x",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans antialiased flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
