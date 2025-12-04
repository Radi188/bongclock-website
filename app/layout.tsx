import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { defaultSEO } from "@/lib/seo.config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: defaultSEO.defaultTitle || "BongClock",
    template: defaultSEO.titleTemplate || "%s | BongClock",
  },
  description: defaultSEO.description || "Your company description here",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "apple-touch-icon",
        url: "/apple-icon.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "BongClock",
  },
  openGraph: {
    title: defaultSEO.defaultTitle,
    description: defaultSEO.description,
    url: defaultSEO.openGraph?.url,
    siteName: defaultSEO.openGraph?.siteName,
    images: defaultSEO.openGraph?.images,
    locale: defaultSEO.openGraph?.locale,
    type: "website",
  },
  twitter: {
    card: defaultSEO.twitter?.cardType || "summary_large_image",
    title: defaultSEO.defaultTitle,
    description: defaultSEO.description,
    creator: defaultSEO.twitter?.handle,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
  ),
  themeColor: "#0069D9",
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
