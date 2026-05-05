'use client';

import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { useRef, useState } from 'react';

export { metadata } from './metadata';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'info@yourdevsolutions.com', href: 'mailto:info@yourdevsolutions.com' },
  { icon: Phone, label: 'Phone', value: '+880 1XXX-XXXXXX', href: 'tel:+8801XXXXXXXX' },
  { icon: MapPin, label: 'Location', value: 'Dhaka, Bangladesh', href: '#' },
  { icon: Clock, label: 'Hours', value: 'Mon-Fri: 9AM-6PM', href: '#' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sent');
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus('');
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#060618]">
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 mesh-bg grid-bg relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#a855f7] opacity-[0.06] blur-[80px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Section>
            <motion.div variants={fadeUp}><span className="section-tag"><MessageSquare size={11} /> Let's Talk</span></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black mt-3 mb-6 leading-tight">
              <span className="gradient-text">Get in Touch</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-gray-500 max-w-2xl mx-auto">
              Have a project in mind? Let's discuss how we can help you achieve your goals.
            </motion.p>
          </Section>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060618]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Section className="lg:col-span-1 space-y-5">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.a key={i} href={info.href} variants={fadeUp} className="glass-card rounded-xl p-5 flex items-start gap-4 group">
                    <div className="icon-box !w-12 !h-12 shrink-0"><Icon size={18} /></div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">{info.label}</div>
                      <div className="text-white font-medium">{info.value}</div>
                    </div>
                  </motion.a>
                );
              })}
            </Section>

            <Section className="lg:col-span-2">
              <motion.form variants={fadeUp} onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
                <h3 className="text-2xl font-black text-white mb-6">Send us a message</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:border-[#00d4ff] focus:outline-none transition-colors" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:border-[#00d4ff] focus:outline-none transition-colors" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="mb-5">
                  <label className="block text-sm text-gray-400 mb-2">Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:border-[#00d4ff] focus:outline-none transition-colors" placeholder="Project inquiry" />
                </div>
                <div className="mb-6">
                  <label className="block text-sm text-gray-400 mb-2">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:border-[#00d4ff] focus:outline-none transition-colors resize-none" placeholder="Tell us about your project..." />
                </div>
                {status === 'sent' && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-5 p-4 bg-[#00ffa3]/10 border border-[#00ffa3]/30 rounded-lg flex items-center gap-2 text-[#00ffa3]">
                    <CheckCircle2 size={18} />
                    <span className="text-sm font-medium">Message sent! We'll get back to you soon.</span>
                  </motion.div>
                )}
                <button type="submit" className="btn-primary w-full md:w-auto">
                  Send Message <Send size={16} />
                </button>
              </motion.form>
            </Section>
          </div>
        </div>
      </section>
    </div>
  );
}
