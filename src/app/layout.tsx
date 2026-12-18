import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "BolEnglish AI — Free Spoken English & AI Speaking Partner",
  description:
    "Learn Spoken English from Beginner to Advanced with daily 15-minute paths, Hindi-to-English bridge, shadowing audio, and a 24/7 AI Speaking Partner.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo-mark.png", type: "image/png" },
    ],
    apple: "/logo-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Noto+Sans+Devanagari:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="app-canvas text-[#0B221A] dark:text-[#F2F7F4] transition-colors duration-200 min-h-screen flex flex-col overflow-x-clip">
        <AppProvider>
          <Navbar />
          <main className="flex-1 min-w-0 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 pb-24 md:pb-12">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
