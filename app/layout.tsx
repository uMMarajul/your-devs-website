import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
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
  title: {
    default: "Your Dev Solutions - Expert Web Development & Software Engineering",
    template: "%s | Your Dev Solutions"
  },
  description: "Your Dev Solutions delivers cutting-edge web development, full-stack engineering, and enterprise software solutions. Expert team specializing in React, Next.js, Node.js, and cloud infrastructure.",
  keywords: ["web development", "software engineering", "full stack development", "React", "Next.js", "Node.js", "enterprise applications", "cloud solutions", "DevOps", "Bangladesh", "Dhaka"],
  authors: [{ name: "Your Dev Solutions" }],
  creator: "Your Dev Solutions",
  publisher: "Your Dev Solutions",
  metadataBase: new URL("https://yourdevsolutions.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdevsolutions.com",
    siteName: "Your Dev Solutions",
    title: "Your Dev Solutions - Expert Web Development & Software Engineering",
    description: "Cutting-edge web development and software engineering solutions. Specializing in React, Next.js, and enterprise applications.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Your Dev Solutions"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Dev Solutions - Expert Web Development",
    description: "Cutting-edge web development and software engineering solutions.",
    images: ["/og-image.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  verification: {
    google: "your-google-verification-code",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
