import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Our Services - Web Development & Software Engineering Solutions",
  description: "Comprehensive web development services including frontend development with React/Next.js, backend APIs, enterprise applications, cloud infrastructure, DevOps, and database solutions.",
  keywords: ["web development services", "frontend development", "backend development", "React development", "Next.js development", "enterprise applications", "cloud solutions", "DevOps services", "database design", "API development"],
  openGraph: {
    title: "Our Services - Web Development & Software Engineering",
    description: "Full-stack development, enterprise applications, cloud infrastructure, and DevOps solutions tailored to your business needs.",
    url: "https://yourdevsolutions.com/services",
    type: "website",
    images: [
      {
        url: "/og-services.jpg",
        width: 1200,
        height: 630,
        alt: "Your Dev Solutions Services"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services - Web Development & Software Engineering",
    description: "Full-stack development, enterprise applications, and cloud solutions.",
    images: ["/og-services.jpg"]
  },
  alternates: {
    canonical: "/services"
  }
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
