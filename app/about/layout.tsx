import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Us - Meet Our Expert Development Team",
  description: "Meet the talented team behind Your Dev Solutions. Four expert engineers specializing in full-stack development, solution architecture, and enterprise software engineering.",
  keywords: ["about us", "development team", "software engineers", "MD Marajul Islam", "Naimul Hasan", "Mehedi Hasan Sajjat", "Hasan Al Masiur", "Bangladesh developers"],
  openGraph: {
    title: "About Us - Meet Our Expert Development Team",
    description: "Meet the talented team behind Your Dev Solutions. Expert engineers delivering cutting-edge software solutions.",
    url: "https://yourdevsolutions.com/about",
    type: "website",
    images: [
      {
        url: "/og-about.jpg",
        width: 1200,
        height: 630,
        alt: "Your Dev Solutions Team"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us - Meet Our Expert Development Team",
    description: "Meet the talented team behind Your Dev Solutions.",
    images: ["/og-about.jpg"]
  },
  alternates: {
    canonical: "/about"
  }
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
