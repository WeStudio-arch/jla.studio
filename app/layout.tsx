import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WE STUDIO // HIGH FIDELITY DIGITAL CRAFT",
  description: "Real work for real visions. Bespoke Graphic & Web design built from scratch with uncompromising neo-brutalist visual quality.",
  keywords: ["Design Studio", "Graphic Design", "Web Design", "UI/UX Design", "Art Direction", "Figma", "Neo-Brutalism", "Next.js"],
  authors: [{ name: "Jean Luc Anicet" }],
  creator: "WE STUDIO",
  metadataBase: new URL("https://westudio.design"), // Placeholder production domain
  openGraph: {
    title: "WE STUDIO // HIGH FIDELITY DIGITAL CRAFT",
    description: "Bespoke Graphic & Web design built from scratch. Available for projects.",
    url: "https://westudio.design",
    siteName: "WE STUDIO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WE STUDIO // HIGH FIDELITY DIGITAL CRAFT",
    description: "Bespoke Graphic & Web design built from scratch.",
    creator: "@westudio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-[#050505] text-white min-h-screen selection:bg-white selection:text-black">
        {/* Film grain/noise overlay */}
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
