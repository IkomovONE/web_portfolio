import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daniil Komov | Junior Software Engineer",
  description: "Junior Software Engineer (MSc Information Technology) focused on backend systems, cloud-native architecture, and API design. Built with Go, TypeScript, Python, and AWS.",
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
    siteName: "Daniil Komov Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniil Komov | Junior Software Engineer",
    description: "Junior Software Engineer focused on backend systems, cloud-native architecture, and API design.",
    creator: "@daniilkomov",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}