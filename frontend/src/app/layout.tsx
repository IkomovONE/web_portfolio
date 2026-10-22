import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

// Newsreader for display type, Instrument Sans for everything else.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daniil Komov | Junior Software Engineer",
  description:
    "Junior Software Engineer (MSc Information Technology) focused on backend systems, cloud-native architecture, and API design. Built with Go, TypeScript, Python, and AWS.",
  keywords: [
    "Junior Software Engineer",
    "Backend Developer",
    "Go",
    "TypeScript",
    "Python",
    "AWS",
    "Cloud Engineer",
    "Portfolio",
  ],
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
    description:
      "Junior Software Engineer focused on backend systems, cloud-native architecture, and API design.",
    siteName: "Daniil Komov Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniil Komov | Junior Software Engineer",
    description:
      "Junior Software Engineer focused on backend systems, cloud-native architecture, and API design.",
    creator: "@daniilkomov",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${instrumentSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
