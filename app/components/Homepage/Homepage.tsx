"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ClientLogos from "../client-logos/ClientLogos";
import AboutUs from "../AboutUs";
import Contact from "../Contact";

gsap.registerPlugin(ScrollTrigger);

// ─── Data ─────────────────────────────────────────────────────────────────────

const problems = [
  {
    icon: "💧",
    title: "Ceiling Seepage",
    desc: "Persistent dripping from the floor above can damage expensive electrical fittings and compromise your ceiling's safety.",
  },
  {
    icon: "🏚️",
    title: "Terrace Cracks",
    desc: "Structural cracks in roof slabs allow monsoon rains to seep into your living space, weakening the entire structure over time.",
  },
  {
    icon: "🧱",
    title: "Wall Dampness",
    desc: "Bubbling paint and unsightly patches are signs of deep structural moisture that can lead to health issues and mold.",
  },
];

const services = [
  {
    icon: "🛡️",
    title: "Waterproofing",
    desc: "Complete terrace, bathroom, and basement sealing solutions.",
    href: "/services#waterproofing",
  },
  {
    icon: "🔩",
    title: "Micro Concrete",
    desc: "Structural repairs for beams and columns using high-strength mortars.",
    href: "/services#grouting",
  },
  {
    icon: "🏗️",
    title: "Renovation",
    desc: "Premium civil renovations to revitalize aging properties.",
    href: "/services",
  },
  {
    icon: "🏭",
    title: "Epoxy Flooring",
    desc: "Durable, chemical-resistant industrial flooring solutions.",
    href: "/services#flooring",
  },
];

const pillars = [
  { value: "25+", label: "Years Experience", desc: "Decades of handling Chennai's unique coastal weather challenges." },
  { value: "500+", label: "Happy Homes", desc: "We use only top-tier polymer and PU based sealants for lasting results." },
  { value: "100%", label: "In-House Team", desc: "In-house trained professionals, no third-party contractors involved." },
  { value: "10Y", label: "Guarantee", desc: "Rigid project management ensuring we meet every milestone." },
];

const guarantees = [
  "Terrace Rework that keeps water out",
  "10-Year Performance Guarantee",
  "Industrial Grade Advanced PU Systems",
];

const recentProjects = [
  {
    title: "Adyar Residential Tower",
    type: "Terrace Waterproofing",
    area: "4,500 sq.ft",
    year: "2024",
    tag: "⭐ Flagship",
  },
  {
    title: "T Nagar Commercial Complex",
    type: "Basement Tanking",
    area: "8,200 sq.ft",
    year: "2024",
    tag: "🏗️ Deep Work",
  },
  {
    title: "Ambattur Pharma Facility",
    type: "Epoxy Flooring",
    area: "12,000 sq.ft",
    year: "2023",
    tag: "🏭 Industrial",
  },
];

// ─── Animation Variants ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Component ─────────────────────────────────────────────────────────────────

export default function Homepage() {
  const problemsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const heroParticlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Floating particle orbs in hero
    if (heroParticlesRef.current) {
      const orbs = heroParticlesRef.current.children;
      gsap.to(orbs, {
        y: "-=20",
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.8,
      });
    }

    // Problems section stagger
    if (problemsRef.current) {
      gsap.fromTo(
        problemsRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: problemsRef.current, start: "top 78%", once: true },
        }
      );
    }

    // Services cards stagger + scale
    if (servicesRef.current) {
      gsap.fromTo(
        servicesRef.current.children,
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: servicesRef.current, start: "top 78%", once: true },
        }
      );
    }

    // Pillars stagger
    if (pillarsRef.current) {
      gsap.fromTo(
        pillarsRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: pillarsRef.current, start: "top 80%", once: true },
        }
      );
    }

    // Recent projects slide in
    if (projectsRef.current) {
      gsap.fromTo(
        projectsRef.current.children,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: projectsRef.current, start: "top 80%", once: true },
        }
      );
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <main className="flex flex-col min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-8 min-h-[90vh] flex items-center bg-signature-gradient text-white overflow-hidden">
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(var(--on-primary) 1px,transparent 1px),linear-gradient(90deg,var(--on-primary) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating orbs */}
        <div ref={heroParticlesRef} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-[var(--tertiary-fixed-dim)]/10 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
          <div className="absolute top-1/2 right-1/3 w-32 h-32 rounded-full bg-[var(--primary-container)]/30 blur-2xl" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-label-md text-[var(--tertiary-fixed-dim)] mb-5"
          >
            Chennai&apos;s Most Trusted · Since 1999
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-heading-lg leading-tight mb-6"
          >
            Engineering-Grade Solutions
            <br />
            <span className="text-[var(--tertiary-fixed-dim)]">
              for Structural Integrity
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-body-lg text-white/85 mb-4 max-w-2xl"
          >
            Protect your investment with Chennai&apos;s most reliable waterproofing
            experts. Premium polymer science meets 25 years of structural engineering.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-sm text-[var(--tertiary-fixed-dim)] font-semibold mb-10"
          >
            ✓ Serving 500+ Happy Homes across Chennai
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center gap-2 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-8 py-4 rounded-xl font-bold text-lg shadow-[0_8px_24px_rgba(250,189,0,0.35)] hover:bg-yellow-400 transition-colors"
            >
              Get Free Assessment
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/917418592969"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors"
            >
              <span>💬</span> WhatsApp Now
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── Client Logos ──────────────────────────────────────────────────────── */}
      <ClientLogos />

      {/* ── Problem Showcase ──────────────────────────────────────────────────── */}
      <section className="py-24 px-8 bg-[var(--surface-container-low)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              Common Problems We Solve
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              Is Your Property at Risk?
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)]">
              Early diagnosis prevents structural damage worth lakhs. Identify
              your problem below.
            </p>
          </motion.div>

          <div
            ref={problemsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {problems.map((p, i) => (
              <div
                key={i}
                className="bg-[var(--surface-container-lowest)] p-8 rounded-2xl shadow-ambient border border-[var(--outline-variant)]/20 relative overflow-hidden group hover:border-[var(--tertiary-fixed-dim)]/40 transition-colors duration-300"
              >
                <div className="text-4xl mb-5">{p.icon}</div>
                <h3 className="font-heading font-bold text-xl text-[var(--primary)] mb-3">
                  {p.title}
                </h3>
                <p className="text-body-lg text-[var(--on-surface-variant)]">
                  {p.desc}
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--tertiary-fixed-dim)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300 rounded-b-2xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us — Guarantee Strip ──────────────────────────────────────────── */}
      <section className="py-12 px-8 bg-[var(--primary)]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <p className="text-white/70 text-sm font-semibold uppercase tracking-wider shrink-0">
            Why SealRight?
          </p>
          <div className="flex flex-wrap gap-4">
            {guarantees.map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold"
              >
                <span className="text-[var(--tertiary-fixed-dim)]">✓</span>
                {g}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Grid ─────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 px-8 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              What We Offer
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              Comprehensive Waterproofing
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)]">
              Witness the transformation from a compromised structure to a
              permanent, leak-proof environment.
            </p>
          </motion.div>

          <div
            ref={servicesRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,30,64,0.08)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-[var(--surface-container-lowest)] p-8 rounded-2xl shadow-ambient border border-[var(--outline-variant)]/20 group cursor-pointer"
              >
                <div className="text-4xl mb-5">{s.icon}</div>
                <h3 className="font-heading font-bold text-lg text-[var(--primary)] mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed mb-5">
                  {s.desc}
                </p>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-1 text-[var(--primary)] font-semibold text-sm group-hover:gap-2 transition-all duration-300"
                >
                  Learn more <span>→</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/services"
                className="inline-block bg-[var(--primary)] text-white px-8 py-4 rounded-xl font-bold shadow-ambient hover:bg-[var(--primary-container)] transition-colors duration-300"
              >
                View All Services →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Blueprint of Excellence (Pillars) ─────────────────────────────────── */}
      <section className="py-24 px-8 bg-[var(--surface-container-low)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              Our Strengths
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              The Blueprint of Excellence
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)]">
              &ldquo;Setting the standard for Chennai&apos;s construction protection since 1999.&rdquo;
            </p>
          </motion.div>

          <div
            ref={pillarsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {pillars.map((p, i) => (
              <div
                key={i}
                className="text-center bg-[var(--surface-container-lowest)] p-8 rounded-2xl shadow-ambient border border-[var(--outline-variant)]/20"
              >
                <div className="text-display-lg text-[var(--primary)] mb-1">{p.value}</div>
                <div className="font-heading font-bold text-base text-[var(--tertiary-fixed-dim)] mb-3">
                  {p.label}
                </div>
                <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recent Projects Preview ───────────────────────────────────────────── */}
      <section id="projects" className="py-24 px-8 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div>
              <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
                Portfolio
              </p>
              <h2 className="text-heading-md text-[var(--primary)] mb-0">
                Recent Projects
              </h2>
              <p className="text-body-lg text-[var(--on-surface-variant)]">
                From landmark apartments to industrial warehouses, we protect
                Chennai&apos;s infrastructure.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="shrink-0">
              <Link
                href="/projects"
                className="inline-block bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-6 py-3 rounded-xl font-bold shadow-ambient hover:bg-yellow-400 transition-colors"
              >
                View All Projects →
              </Link>
            </motion.div>
          </motion.div>

          <div
            ref={projectsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {recentProjects.map((proj, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="bg-signature-gradient text-white p-8 rounded-2xl shadow-ambient relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
                <span className="inline-block bg-white/15 text-white text-xs font-bold px-3 py-1 rounded-full mb-5">
                  {proj.tag}
                </span>
                <h3 className="font-heading font-bold text-lg mb-1">{proj.title}</h3>
                <p className="text-white/70 text-sm mb-5">{proj.type}</p>
                <div className="flex gap-3 flex-wrap">
                  <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full">
                    📐 {proj.area}
                  </span>
                  <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full">
                    🗓 {proj.year}
                  </span>
                </div>
                <div className="mt-5 h-[2px] w-full rounded-full bg-gradient-to-r from-[var(--tertiary-fixed-dim)] to-transparent opacity-50" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Section ─────────────────────────────────────────────────────── */}
      <AboutUs />

      {/* ── Contact Section ───────────────────────────────────────────────────── */}
      <Contact />

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="bg-[var(--primary)] text-white py-16 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="font-heading font-bold text-2xl mb-3">
              Seal<span className="text-[var(--tertiary-fixed-dim)]">Right</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Professional waterproofing and structural restoration experts in
              Chennai. Committed to protecting your home from water damage since 1999.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><Link href="/services" className="hover:text-white transition-colors">Terrace Waterproofing</Link></li>
              <li><Link href="/services#grouting" className="hover:text-white transition-colors">Basement Injection</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Wall Sealing</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects Portfolio</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Office</h4>
            <p className="text-white/70 text-sm mb-1">123, Anna Salai, Chennai, Tamil Nadu 600002</p>
            <p className="text-white/70 text-sm mb-4">Mon – Sat: 9:00 AM – 7:00 PM · Sunday: Closed</p>
            <div className="flex gap-3">
              <a href="tel:+917418592969" className="bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-400 transition-colors">
                📞 Call
              </a>
              <a href="https://wa.me/917418592969" target="_blank" rel="noopener noreferrer" className="bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/20 transition-colors">
                💬 Chat
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          <span>© 2024 SealRight Waterproofing Chennai. All Rights Reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
