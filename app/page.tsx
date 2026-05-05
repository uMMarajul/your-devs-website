'use client';

import { motion, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, Cloud, Code, Database, Rocket, Server, Shield, Star, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRef } from 'react';

const HeroScene = dynamic(() => import('@/components/HeroScene'), { ssr: false });

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } };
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

const services = [
  { icon: Code,     title: 'Frontend Development',  desc: 'Pixel-perfect UIs with React, Next.js, and modern animation frameworks.' },
  { icon: Server,   title: 'Backend Development',    desc: 'Scalable APIs, microservices, and server architecture that never sleeps.' },
  { icon: Rocket,   title: 'Enterprise Applications',desc: 'Complex business logic delivered with clean, maintainable architecture.' },
  { icon: Shield,   title: 'Deployment & QA',        desc: 'CI/CD pipelines, automated testing, and monitoring for bulletproof releases.' },
  { icon: Database, title: 'Database Solutions',     desc: 'SQL & NoSQL design, optimization, and real-time data engineering.' },
  { icon: Cloud,    title: 'Cloud & DevOps',         desc: 'AWS, GCP, and Azure setups — infrastructure as code, done right.' },
];

const team = [
  { name: 'MD Marajul Islam',   role: 'CEO and Engineering Lead',        color: 'from-[#00d4ff] to-[#0099bb]', image: '/marajul.jpg' },
  { name: 'Naimul Hasan',       role: 'Solution Architect and Senior Engineer', color: 'from-[#a855f7] to-[#7c3aed]', image: '/naim.jpg' },
  { name: 'Mehedi Hasan Sajjat',role: 'Full Stack Engineer',            color: 'from-[#00ffa3] to-[#00b374]', image: '/sajjat.jpg' },
  { name: 'Hasan Al Masiur',    role: 'Backend Engineer',                color: 'from-[#f59e0b] to-[#d97706]', image: '/masiur.jpg' },
];

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '4',   label: 'Expert Developers' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '24/7', label: 'Support Available' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060618]">

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden mesh-bg grid-bg">
        <div className="absolute inset-0 z-0 opacity-70">
          <HeroScene />
        </div>

        {/* floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#00d4ff] opacity-[0.06] blur-[80px] animate-float pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#a855f7] opacity-[0.06] blur-[80px] animate-float-delayed pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="section-tag"><Zap size={11} /> Innovation Meets Engineering</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}
            className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 leading-[0.95] tracking-tighter"
          >
            <span className="gradient-text animate-text-glow">Your Dev</span>
            <br />
            <span className="text-white">Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We architect and build <span className="text-[#00d4ff]">scalable web systems</span>, enterprise-grade backends,
            and stunning frontends — then ship them with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/contact" className="btn-primary">
              Start a Project <ArrowRight size={17} />
            </Link>
            <Link href="/services" className="btn-outline">
              Explore Services
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} className="animate-bounce" />
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 border-y border-white/5 bg-[#070720]">
        <div className="max-w-5xl mx-auto px-4">
          <Section className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center">
                <div className="text-4xl md:text-5xl font-black gradient-text mb-1">{s.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{s.label}</div>
              </motion.div>
            ))}
          </Section>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060618] grid-bg">
        <div className="max-w-7xl mx-auto">
          <Section className="text-center mb-16">
            <motion.div variants={fadeUp}><span className="section-tag"><Star size={11} /> What We Do</span></motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Our Services</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 max-w-xl mx-auto">End-to-end development services for startups and enterprises alike.</motion.p>
          </Section>

          <Section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={i} variants={fadeUp} className="glass-card rounded-2xl p-6">
                  <div className="icon-box mb-4"><Icon size={20} /></div>
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </Section>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07071a]">
        <div className="max-w-7xl mx-auto">
          <Section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <span className="section-tag">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-3 mb-6">
                Built different.<br />
                <span className="gradient-text">Delivered with precision.</span>
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                We don't just write code — we engineer solutions. Every line is crafted with scalability,
                maintainability, and performance in mind.
              </p>
              <Link href="/about" className="btn-outline">Learn About Us</Link>
            </motion.div>

            <Section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Scalable Architecture', 'Modern Tech Stack', 'Agile Delivery', 'CI/CD Pipelines',
                'Quality Assurance', 'Post-Launch Support', 'Security First', 'Cloud Native'].map((f, i) => (
                <motion.div key={i} variants={fadeUp} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                  <CheckCircle2 size={16} className="text-[#00ffa3] shrink-0" />
                  <span className="text-sm text-gray-300">{f}</span>
                </motion.div>
              ))}
            </Section>
          </Section>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060618] grid-bg">
        <div className="max-w-7xl mx-auto">
          <Section className="text-center mb-16">
            <motion.div variants={fadeUp}><span className="section-tag">The People</span></motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Meet the Team</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 max-w-xl mx-auto">Four engineers. One mission. Infinite possibilities.</motion.p>
          </Section>

          <Section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <motion.div
                key={i} variants={fadeUp}
                className="glass-card rounded-2xl p-6 text-center group"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{ scale: 1.03, rotateY: 4, rotateX: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="relative w-20 h-20 rounded-2xl mx-auto mb-4 overflow-hidden ring-2 ring-white/10 shadow-lg group-hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-shadow">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="font-bold text-white mb-1">{m.name}</h3>
                <p className="text-xs text-[#00d4ff] uppercase tracking-widest">{m.role}</p>
              </motion.div>
            ))}
          </Section>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-4 relative overflow-hidden bg-[#07071a]">
        <div className="absolute inset-0 mesh-bg opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#a855f7] opacity-10 blur-[100px] rounded-full pointer-events-none" />
        <Section className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div variants={fadeUp}><span className="section-tag">Ready?</span></motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mt-4 mb-6 leading-tight">
            Let's build something <span className="gradient-text">exceptional</span> together.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-500 mb-10 text-lg">
            Drop us a message and we'll get back to you within 24 hours.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Get in Touch <ArrowRight size={17} />
            </Link>
            <Link href="/services" className="btn-outline">View All Services</Link>
          </motion.div>
        </Section>
      </section>

    </div>
  );
}
