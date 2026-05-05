import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Us - Get in Touch with Our Development Team",
  description: "Ready to start your next project? Contact Your Dev Solutions for expert web development and software engineering services. Based in Dhaka, Bangladesh. Available Mon-Fri 9AM-6PM.",
  keywords: ["contact", "get in touch", "web development inquiry", "project consultation", "Dhaka Bangladesh", "software development contact"],
  openGraph: {
    title: "Contact Us - Get in Touch with Our Development Team",
    description: "Ready to start your next project? Contact us for expert web development and software engineering services.",
    url: "https://yourdevsolutions.com/contact",
    type: "website",
    images: [
      {
        url: "/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Your Dev Solutions"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us - Get in Touch",
    description: "Ready to start your next project? Contact us today.",
    images: ["/og-contact.jpg"]
  },
  alternates: {
    canonical: "/contact"
  }
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
