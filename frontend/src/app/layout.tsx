import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { isAuthor } from "@/lib/auth";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Daniil Komov | Junior Software Engineer",
    template: "%s | Daniil Komov",
  },
  description:
    "Junior Software Engineer (MSc Information Technology) focused on backend systems, cloud-native architecture, and API design. Built with Go, TypeScript, Python, and AWS.",
  keywords: ["Junior Software Engineer", "Backend Developer", "Go", "TypeScript", "Python", "AWS", "Cloud Engineer", "Portfolio"],
  authors: [{ name: "Daniil Komov" }],
  creator: "Daniil Komov",
  publisher: "Daniil Komov",
  robots: "index, follow",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://daniilkomov.dev",
    title: "Daniil Komov | Junior Software Engineer",
    description: "Junior Software Engineer focused on backend systems, cloud-native architecture, and API design.",
    siteName: "Daniil Komov",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#100f0c" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

async function SessionNavigation() {
  return <Navigation isAuthor={await isAuthor()} />;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrumentSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Suspense fallback={<Navigation />}>
          <SessionNavigation />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
