"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Data ─────────────────────────────────────────────────────────────────────

const FILTERS = ["All", "Terrace", "Basement", "Industrial", "Facade"];

const projects = [
  {
    id: 1,
    category: "Terrace",
    title: "Adyar Residential Tower",
    subtitle: "Multi-stage Terrace Waterproofing",
    area: "4,500 sq.ft",
    duration: "12 Days",
    year: "2024",
    tag: "Flagship Project",
    tagColor: "bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)]",
    desc: "This 4,500 sq.ft terrace was compromised by severe slab leakage. Our multi-stage SealRight system engineered a permanent, heat-reflective barrier using crystalline tech and SRI > 105 topcoat.",
    highlights: [
      { icon: "🛡️", title: "Absolute Sealing", desc: "Hydrostatic pressure resistant membrane." },
      { icon: "☀️", title: "Thermal Shield", desc: "SRI > 105 top-coat reducing indoor temperature." },
      { icon: "⚡", title: "7-Layer System", desc: "Military-grade polymer composite application." },
    ],
  },
  {
    id: 2,
    category: "Basement",
    title: "T Nagar Commercial Complex",
    subtitle: "Negative Pressure Grouting",
    area: "8,200 sq.ft",
    duration: "18 Days",
    year: "2024",
    tag: "Deep Injection",
    tagColor: "bg-[var(--primary)] text-white",
    desc: "Underground parking plagued by hydrostatic water ingress. Our high-pressure PU injection system sealed every micro-crack, restoring structural integrity without demolition.",
    highlights: [
      { icon: "💉", title: "PU Injection", desc: "High-pressure epoxy sealing of micro-cracks." },
      { icon: "🔬", title: "Crystalline Tech", desc: "Self-sealing concrete matrix treatment." },
      { icon: "🏗️", title: "No Demolition", desc: "Structural recovery without reconstruction." },
    ],
  },
  {
    id: 3,
    category: "Industrial",
    title: "Ambattur Pharma Facility",
    subtitle: "Heavy-Duty Epoxy Flooring",
    area: "12,000 sq.ft",
    duration: "8 Days",
    year: "2023",
    tag: "Industrial Grade",
    tagColor: "bg-[var(--secondary)] text-white",
    desc: "Pharmaceutical-grade anti-static epoxy flooring for a GMP-certified manufacturing floor. Zero VOC, chemical resistant, and seamless hygienic finish meeting FDA guidelines.",
    highlights: [
      { icon: "🧪", title: "Anti-Static", desc: "ESD-safe flooring for sensitive equipment." },
      { icon: "🌿", title: "Zero VOC", desc: "Safe for pharmaceutical environments." },
      { icon: "✨", title: "Seamless Finish", desc: "Hygienic, GMP-certified surface." },
    ],
  },
  {
    id: 4,
    category: "Facade",
    title: "Anna Nagar Heritage Building",
    subtitle: "Facade Restoration & Coating",
    area: "6,800 sq.ft",
    duration: "22 Days",
    year: "2023",
    tag: "Heritage Restore",
    tagColor: "bg-[var(--tertiary)] text-white",
    desc: "A 40-year-old residential facade suffering from carbonation and rebar corrosion. Deep structural cleaning, anti-carbonation coating, and elastomeric finish extended lifespan by 25 years.",
    highlights: [
      { icon: "🏛️", title: "Anti-Carbonation", desc: "Protective barrier against CO₂ ingress." },
      { icon: "🔧", title: "Rebar Passivation", desc: "Stops corrosion at the source." },
      { icon: "🎨", title: "Elastomeric Coat", desc: "Bridges hairline cracks dynamically." },
    ],
  },
  {
    id: 5,
    category: "Basement",
    title: "OMR IT Park — Block C",
    subtitle: "Tanking & Drainage System",
    area: "15,000 sq.ft",
    duration: "30 Days",
    year: "2023",
    tag: "Large Scale",
    tagColor: "bg-[var(--primary-container)] text-white",
    desc: "Multi-level basement tanking for a 5-storey IT park. Combination of external membrane waterproofing and internal cavity drainage channel system for 100% dry basement guarantee.",
    highlights: [
      { icon: "🌊", title: "Cavity Drainage", desc: "Managed water system with sump pump." },
      { icon: "🛡️", title: "External Membrane", desc: "HDPE sheet bonded to structure." },
      { icon: "✅", title: "100% Guarantee", desc: "Dry basement lifetime assurance." },
    ],
  },
  {
    id: 6,
    category: "Terrace",
    title: "Velachery Apartment Block",
    subtitle: "Terrace Garden Waterproofing",
    area: "3,200 sq.ft",
    duration: "10 Days",
    year: "2024",
    tag: "Green Roof",
    tagColor: "bg-green-700 text-white",
    desc: "Root-resistant waterproofing membrane for a terrace garden installation. Dual-layer protection with drainage board, filter fabric, and root barrier to protect the structure permanently.",
    highlights: [
      { icon: "🌱", title: "Root Barrier", desc: "High-density polyethylene root-proof layer." },
      { icon: "💧", title: "Drainage Board", desc: "Efficient water retention and runoff." },
      { icon: "🔒", title: "Dual-Layer", desc: "Belt-and-suspenders membrane system." },
    ],
  },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "12Y", label: "Years of Excellence" },
  { value: "100%", label: "Leak-Free Guarantee" },
  { value: "48H", label: "Emergency Response" },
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

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.25 } },
};

// ─── Component ─────────────────────────────────────────────────────────────────

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const statsRef = useRef<HTMLDivElement>(null);
  const heroLineRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    // Hero underline
    if (heroLineRef.current) {
      gsap.fromTo(
        heroLineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.1, ease: "power3.out", delay: 0.5 }
      );
    }

    // Stats counter stagger
    if (statsRef.current) {
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }

    // CTA section
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--surface)]">

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-8 bg-signature-gradient text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(var(--on-primary) 1px,transparent 1px),linear-gradient(90deg,var(--on-primary) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-label-md text-[var(--tertiary-fixed-dim)] mb-4"
          >
            Our Work & Transformations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-heading-lg leading-tight mb-2 relative inline-block"
          >
            From Vulnerability
            <br />
            <span className="text-[var(--tertiary-fixed-dim)]">
              To Absolute Protection
            </span>
            <span
              ref={heroLineRef}
              className="absolute -bottom-2 left-0 h-[3px] w-full bg-[var(--tertiary-fixed-dim)] block rounded-full"
            />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-body-lg text-white/80 mt-8 max-w-2xl"
          >
            We don&apos;t just seal; we redefine architectural durability across
            Chennai&apos;s skyline. Every project is a testament to engineering
            precision.
          </motion.p>
        </div>
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 bottom-0 w-64 h-64 rounded-full bg-[var(--tertiary-fixed-dim)]/10 blur-2xl pointer-events-none" />
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────────────── */}
      <section className="py-12 px-8 bg-[var(--surface-container-high)]">
        <div
          ref={statsRef}
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-display-lg font-heading font-bold text-[var(--primary)]">
                {s.value}
              </div>
              <div className="text-sm font-sans font-semibold text-[var(--on-surface-variant)] mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Filter + Grid ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-8 bg-[var(--surface-container-low)]">
        <div className="max-w-7xl mx-auto">

          {/* Section heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              Case Studies
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              Technical Excellence in Every Project
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)]">
              A showcase of precision waterproofing and structural restoration
              across Chennai.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {FILTERS.map((f) => (
              <motion.button
                key={f}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold font-sans transition-all duration-300 ${
                  activeFilter === f
                    ? "bg-[var(--primary)] text-white shadow-ambient"
                    : "bg-[var(--surface-container-lowest)] text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]"
                }`}
              >
                {f}
              </motion.button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.article
                  key={project.id}
                  variants={cardVariant}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={i}
                  layout
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="bg-[var(--surface-container-lowest)] rounded-2xl overflow-hidden shadow-ambient border border-[var(--outline-variant)]/20 flex flex-col"
                >
                  {/* Card Header */}
                  <div className="relative bg-signature-gradient p-8 overflow-hidden">
                    <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/5 blur-xl" />
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${project.tagColor}`}
                    >
                      {project.tag}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-white/70 text-sm">{project.subtitle}</p>

                    {/* Meta chips */}
                    <div className="flex gap-3 mt-4">
                      <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full">
                        📐 {project.area}
                      </span>
                      <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full">
                        📅 {project.duration}
                      </span>
                      <span className="bg-white/10 text-white/90 text-xs px-3 py-1 rounded-full">
                        🗓 {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-8 flex flex-col flex-1">
                    <p className="text-body-lg text-[var(--on-surface-variant)] mb-6 flex-1">
                      {project.desc}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-3">
                      {project.highlights.map((h, j) => (
                        <div key={j} className="flex items-start gap-3">
                          <span className="text-xl shrink-0">{h.icon}</span>
                          <div>
                            <span className="font-heading font-bold text-sm text-[var(--primary)]">
                              {h.title}
                            </span>
                            <span className="text-sm text-[var(--on-surface-variant)] ml-2">
                              — {h.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Accent bar */}
                    <div className="mt-6 h-1 w-full rounded-full bg-gradient-to-r from-[var(--tertiary-fixed-dim)] via-[var(--primary)] to-transparent opacity-40" />
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-8 bg-[var(--surface)]">
        <div ref={ctaRef} className="max-w-4xl mx-auto text-center">
          <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
            Ready to Transform Your Property?
          </p>
          <h2 className="text-heading-md text-[var(--primary)] mb-4">
            Structural leaks are progressive.
          </h2>
          <p className="text-body-lg text-[var(--on-surface-variant)] mb-10 max-w-2xl mx-auto">
            Protect your investment with Chennai&apos;s most trusted sealing
            specialists. Book a free site inspection today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="tel:+919100000000"
              className="inline-flex items-center gap-3 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-8 py-4 rounded-xl font-bold shadow-ambient hover:bg-yellow-400 transition-colors duration-300"
            >
              <span>📞</span> Call Our Expert
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/919100000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[var(--primary)] text-white px-8 py-4 rounded-xl font-bold shadow-ambient hover:bg-[var(--primary-container)] transition-colors duration-300"
            >
              <span>💬</span> WhatsApp Us
            </motion.a>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="bg-[var(--primary)] text-white py-16 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="font-heading font-bold text-2xl mb-3">SealRight</div>
            <p className="text-white/70 text-sm leading-relaxed">
              Chennai&apos;s premier technical waterproofing consultants.
              Ensuring structural longevity through advanced polymer science.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Our Expertise</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="/services#waterproofing" className="hover:text-white transition-colors">Terrace Systems</a></li>
              <li><a href="/services#grouting" className="hover:text-white transition-colors">Deep Injection</a></li>
              <li><a href="/services#flooring" className="hover:text-white transition-colors">Industrial Epoxy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="/projects" className="hover:text-white transition-colors">Project Portfolio</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">The Team</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Newsletter</h4>
            <p className="text-white/70 text-sm mb-4">Get maintenance tips for your property.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/10 text-white placeholder-white/40 text-sm px-4 py-2 rounded-lg border border-white/20 focus:outline-none focus:border-[var(--tertiary-fixed-dim)]"
              />
              <button className="bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-400 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          <span>© 2024 SEALRIGHT CHENNAI. ENGINEERED PROTECTION.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
