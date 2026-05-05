'use client';

import { motion, useInView } from 'framer-motion';
import { ArrowRight, BarChart, CheckCircle2, Cloud, Code, Database, GitBranch, Rocket, Server, Shield, TestTube, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

export { metadata } from './metadata';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>{children}</motion.div>;
}

const services = [
  { icon: Code, title: 'Frontend Development', desc: 'Beautiful, responsive web applications built with React, Next.js, and modern frameworks.', features: ['React & Next.js', 'Responsive Design', 'Modern UI/UX', 'Performance Optimization'] },
  { icon: Server, title: 'Backend Development', desc: 'Robust server-side solutions with Node.js, Python, and scalable database architectures.', features: ['RESTful APIs', 'GraphQL', 'Microservices', 'Database Design'] },
  { icon: Rocket, title: 'Enterprise Applications', desc: 'Custom enterprise-level solutions tailored to complex business requirements.', features: ['Custom Solutions', 'Scalable Architecture', 'Integration Services', 'Legacy Modernization'] },
  { icon: Shield, title: 'Deployment & QA', desc: 'Comprehensive deployment support and quality assurance testing for production-ready applications.', features: ['CI/CD Pipelines', 'Automated Testing', 'Performance Testing', 'Security Audits'] },
  { icon: Database, title: 'Database Solutions', desc: 'Design and optimization of SQL and NoSQL databases for optimal performance.', features: ['PostgreSQL', 'MongoDB', 'Redis', 'Database Optimization'] },
  { icon: Cloud, title: 'Cloud Services', desc: 'Cloud infrastructure setup and management on AWS, Azure, and Google Cloud.', features: ['Cloud Migration', 'Infrastructure as Code', 'Serverless', 'DevOps'] },
];

const process = [
  { icon: GitBranch, step: 'Discovery', desc: 'Understanding your vision, goals, and technical requirements.' },
  { icon: Code, step: 'Design', desc: 'Crafting wireframes, prototypes, and system architecture.' },
  { icon: Zap, step: 'Development', desc: 'Building with best practices, clean code, and agile sprints.' },
  { icon: TestTube, step: 'Testing', desc: 'Rigorous QA, performance testing, and security audits.' },
  { icon: Rocket, step: 'Deployment', desc: 'Smooth launch with CI/CD pipelines and monitoring.' },
  { icon: BarChart, step: 'Support', desc: 'Ongoing maintenance, updates, and performance optimization.' },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-[#060618]">
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 mesh-bg grid-bg relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#00d4ff] opacity-[0.06] blur-[80px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Section>
            <motion.div variants={fadeUp}><span className="section-tag">What We Offer</span></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-black mt-3 mb-6 leading-tight">
              <span className="gradient-text">Our Services</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-gray-500 max-w-2xl mx-auto">
              End-to-end development solutions designed to scale with your business.
            </motion.p>
          </Section>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060618] grid-bg">
        <div className="max-w-7xl mx-auto">
          <Section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={i} variants={fadeUp} className="glass-card rounded-2xl p-7">
                  <div className="icon-box mb-5"><Icon size={22} /></div>
                  <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-sm text-gray-500 mb-5 leading-relaxed">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-gray-400">
                        <CheckCircle2 size={13} className="text-[#00d4ff] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </Section>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07071a]">
        <div className="max-w-7xl mx-auto">
          <Section className="text-center mb-16">
            <motion.div variants={fadeUp}><span className="section-tag">Our Process</span></motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">How we work</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 max-w-xl mx-auto">A proven methodology from concept to launch and beyond.</motion.p>
          </Section>
          <Section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {process.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div key={i} variants={fadeUp} className="glass rounded-xl p-6 relative group">
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-lg bg-linear-to-br from-[#00d4ff] to-[#a855f7] flex items-center justify-center text-xs font-black text-black shadow-lg">{i + 1}</div>
                  <div className="icon-box mb-4 !w-12 !h-12"><Icon size={18} /></div>
                  <h3 className="font-bold text-white mb-2">{p.step}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </Section>
        </div>
      </section>

      <section className="py-28 px-4 bg-[#060618] grid-bg relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-[#a855f7] opacity-[0.05] blur-[80px] rounded-full pointer-events-none" />
        <Section className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div variants={fadeUp}><span className="section-tag">Ready to Build?</span></motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mt-4 mb-5 leading-tight">
            Let's bring your <span className="gradient-text">vision to life</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link href="/contact" className="btn-primary">Get in Touch <ArrowRight size={17} /></Link>
            <Link href="/about" className="btn-outline">Learn About Us</Link>
          </motion.div>
        </Section>
      </section>
    </div>
  );
}
