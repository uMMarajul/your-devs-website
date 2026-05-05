import { ArrowUpRight, Globe, Mail, MapPin, MessageSquare, Phone, Users, Zap } from 'lucide-react';
import Link from 'next/link';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

const services = [
  'Frontend Development',
  'Backend Development',
  'Enterprise Apps',
  'Deployment & QA',
  'Cloud Services',
  'Mobile Development',
];

export default function Footer() {
  return (
    <footer className="relative bg-[#030310]">
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#00d4ff] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center shadow-[0_0_12px_rgba(0,212,255,0.35)] group-hover:shadow-[0_0_22px_rgba(0,212,255,0.6)] transition-all">
                <Zap size={16} className="text-black" fill="black" />
              </div>
              <span className="font-bold text-base gradient-text">Your Dev Solutions</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              Building the future of enterprise web development with precision and passion.
            </p>
            <div className="flex gap-3">
              {[Globe, MessageSquare, Users].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg glass neon-border flex items-center justify-center text-gray-500 hover:text-[#00d4ff] transition-all">
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Navigation</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#00d4ff] transition-colors group"
                  >
                    <span className="w-0 h-px bg-[#00d4ff] group-hover:w-3 transition-all duration-200 mr-0 group-hover:mr-1" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s} className="text-sm text-gray-500 flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#a855f7]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Get in Touch</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="text-[#00d4ff] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-500">info@yourdevsolutions.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-[#00d4ff] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-500">+880 1XXX-XXXXXX</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-[#00d4ff] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-500">Dhaka, Bangladesh</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00d4ff] hover:text-white transition-colors group"
            >
              Start a Project
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="relative pt-6">
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/8 to-transparent" />
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-600">
            <p>&copy; {new Date().getFullYear()} Your Dev Solutions. All rights reserved.</p>
            <p>Crafted with <span className="text-[#00d4ff]">♥</span> in Dhaka, Bangladesh</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
