'use client';

import { motion, useInView } from 'framer-motion';
import { ArrowRight, Award, Layers, Target, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

export { metadata } from './metadata';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

const values = [
  { icon: Target,    title: 'Our Mission',   desc: 'To deliver cutting-edge web solutions that empower businesses to scale and thrive in the digital landscape.' },
  { icon: Award,     title: 'Our Quality',   desc: 'We hold ourselves to the highest standard. Every deliverable goes through rigorous review before it ships.' },
  { icon: TrendingUp,title: 'Our Growth',    desc: 'Continuously evolving with the latest technologies — we stay ahead so our clients can too.' },
  { icon: Layers,    title: 'Our Approach',  desc: 'Agile methodology, transparent communication, and iterative delivery for maximum impact.' },
];

const team = [
  { name: 'MD Marajul Islam',   role: 'CEO and Engineering Lead',        color: 'from-[#00d4ff] to-[#0099bb]', image: '/marajul.jpg',  desc: 'Architects full-stack systems and leads technical strategy with deep expertise across the entire stack.' },
  { name: 'Naimul Hasan',       role: 'Solution Architect and Senior Engineer', color: 'from-[#a855f7] to-[#7c3aed]', image: '/naim.jpg',   desc: 'Builds seamless end-to-end features, bridging frontend elegance with backend power.' },
  { name: 'Mehedi Hasan Sajjat',role: 'Full Stack Engineer',            color: 'from-[#00ffa3] to-[#00b374]', image: '/sajjat.jpg',   desc: 'Designs robust APIs, database schemas, and server infrastructure for enterprise-grade reliability.' },
  { name: 'Hasan Al Masiur',    role: 'Backend Engineer',                color: 'from-[#f59e0b] to-[#d97706]', image: '/masiur.jpg',   desc: 'Crafts stunning, performant user interfaces with pixel-perfect attention to detail.' },
];

const stats = [
  { value: '50+',  label: 'Projects Delivered' },
  { value: '4',    label: 'Expert Developers'  },
  { value: '100%', label: 'Client Satisfaction'},
  { value: '24/7', label: 'Support Available'  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#060618]">

      {/* Hero */}
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 mesh-bg grid-bg relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[#a855f7] opacity-[0.07] blur-[80px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Section>
            <motion.div variants={fadeUp}><span className="section-tag">About Us</span></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black mt-3 mb-6 leading-tight">
              <span className="gradient-text">Who we are</span>
              <br /><span className="text-white">& what we stand for</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
              A tight-knit team of four engineers passionate about building things that scale, last, and genuinely help businesses grow.
            </motion.p>
          </Section>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 border-y border-white/5 bg-[#070720]">
        <div className="max-w-5xl mx-auto px-4">
          <Section className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center">
                <div className="text-4xl md:text-5xl font-black gradient-text mb-1">{s.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</div>
              </motion.div>
            ))}
          </Section>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060618] grid-bg">
        <div className="max-w-7xl mx-auto">
          <Section className="text-center mb-16">
            <motion.div variants={fadeUp}><span className="section-tag">Our Foundation</span></motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">What drives us</motion.h2>
          </Section>
          <Section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={i} variants={fadeUp} className="glass-card rounded-2xl p-8">
                  <div className="icon-box mb-5"><Icon size={20} /></div>
                  <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </Section>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07071a]">
        <div className="max-w-7xl mx-auto">
          <Section className="text-center mb-16">
            <motion.div variants={fadeUp}><span className="section-tag">The Team</span></motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Meet the builders</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 max-w-xl mx-auto">Four engineers. One shared obsession: shipping great software.</motion.p>
          </Section>
          <Section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((m, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card rounded-2xl p-7 flex gap-5 items-start">
                <div className={`relative w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-lg ring-2 ring-white/10`}>
                  <img
                    src={m.image}
                    alt={m.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-0.5">{m.name}</h3>
                  <p className="text-xs text-[#00d4ff] uppercase tracking-widest mb-3">{m.role}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </Section>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-4 bg-[#060618] grid-bg relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-[#00d4ff] opacity-[0.05] blur-[80px] rounded-full pointer-events-none" />
        <Section className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div variants={fadeUp}><span className="section-tag">Let's Connect</span></motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-4 mb-5 leading-tight">
            Ready to work with <span className="gradient-text">our team?</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link href="/contact" className="btn-primary">Get in Touch <ArrowRight size={17} /></Link>
            <Link href="/services" className="btn-outline">View Services</Link>
          </motion.div>
        </Section>
      </section>

    </div>
  );
}
