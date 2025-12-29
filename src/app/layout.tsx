import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Afhad Holding | Investment Office & Operating Group",
  description: "Afhad Holding is an Abu Dhabi-based family investment office and operating group. Building generational value through disciplined investment and operational excellence.",
  keywords: ["Afhad Holding", "Investment Office", "Abu Dhabi", "Real Estate", "Trading", "Family Office", "UAE Investment"],
  authors: [{ name: "Afhad Holding" }],
  openGraph: {
    title: "Afhad Holding | Investment Office & Operating Group",
    description: "Building generational value through disciplined investment and operational excellence.",
    url: "https://afhadholding.ae",
    siteName: "Afhad Holding",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afhad Holding | Investment Office & Operating Group",
    description: "Building generational value through disciplined investment and operational excellence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Noto+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <main id="main-content">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
