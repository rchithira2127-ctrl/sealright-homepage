"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Data ────────────────────────────────────────────────────────────────────

const primaryServices = [
  {
    id: "waterproofing",
    icon: "🛡️",
    title: "Waterproofing Solutions",
    desc: "Complete moisture management for critical areas using military-grade membranes and nanotechnology coatings.",
    cta: "View Technical Systems",
    bg: "from-[var(--primary)] to-[var(--primary-container)]",
  },
  {
    id: "grouting",
    icon: "🔩",
    title: "Structural Grouting",
    desc: "High-tensile reinforcement for weakened structural elements using specialized micro-concrete polymers. Structural recovery without the need for extensive demolition or reconstruction.",
    cta: "Explore System",
    bg: "from-[#001e40] to-[#003870]",
  },
  {
    id: "facade",
    icon: "🏛️",
    title: "Facade Restoration",
    desc: "Rejuvenating aged architecture through deep structural cleaning and protective aesthetic coatings that last decades.",
    cta: "Explore System",
    bg: "from-[#001a38] to-[#003060]",
  },
  {
    id: "flooring",
    icon: "🏭",
    title: "Industrial Flooring",
    desc: "Heavy-duty epoxy and PU flooring solutions designed for logistics hubs and pharmaceutical manufacturing plants.",
    cta: "Explore System",
    bg: "from-[#001e40] to-[#00254d]",
  },
];

const membraneFeatures = [
  {
    icon: "🔬",
    title: "Crystalline Growth Tech",
    desc: "Closes micro-pores from the inside out.",
  },
  {
    icon: "🌊",
    title: "PU Elastomeric Layers",
    desc: "Flexes with building thermal movement.",
  },
  {
    icon: "⚡",
    title: "7-Layer Application",
    desc: "An impenetrable barrier against hydrostatic pressure.",
  },
  {
    icon: "🛡️",
    title: "Concrete Matrix Bond",
    desc: "Protection integrated into the concrete itself.",
  },
];

const repairServices = [
  {
    icon: "🏗️",
    title: "Column Jacketing",
    desc: "Restoring compressive strength to vertical supports using advanced carbon-fiber wrapping.",
  },
  {
    icon: "💉",
    title: "Crack Injection",
    desc: "High-pressure structural epoxy sealing that eliminates cracks permanently.",
  },
  {
    icon: "🔧",
    title: "Epoxy Resin Injections",
    desc: "Restore load-bearing capacity to structures compromised by age or environmental stress.",
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function Services() {
  const heroLineRef = useRef<HTMLSpanElement>(null);
  const serviceCardsRef = useRef<HTMLDivElement>(null);
  const membraneRef = useRef<HTMLDivElement>(null);
  const repairRef = useRef<HTMLDivElement>(null);
  const diagnosticRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animated underline on hero headline
    if (heroLineRef.current) {
      gsap.fromTo(
        heroLineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.6,
          scrollTrigger: {
            trigger: heroLineRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }

    // Stagger service cards
    if (serviceCardsRef.current) {
      gsap.fromTo(
        serviceCardsRef.current.children,
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: serviceCardsRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }

    // Membrane feature chips
    if (membraneRef.current) {
      gsap.fromTo(
        membraneRef.current.children,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: membraneRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }

    // Repair service list
    if (repairRef.current) {
      gsap.fromTo(
        repairRef.current.children,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: {
            trigger: repairRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }

    // Diagnostic CTA pulse ring
    if (diagnosticRef.current) {
      gsap.fromTo(
        diagnosticRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: diagnosticRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--surface)]">

      {/* ── Hero Banner ──────────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-8 bg-signature-gradient text-white overflow-hidden">
        {/* Decorative grid */}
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
            Our Expertise
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-heading-lg leading-tight mb-2 relative inline-block"
          >
            Engineering-Grade
            <br />
            <span className="text-[var(--tertiary-fixed-dim)]">
              Protection Systems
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
            Precision engineering and advanced material science to safeguard
            your structural assets against Chennai&apos;s extreme weather.
          </motion.p>
        </div>

        {/* Accent orb */}
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 bottom-0 w-64 h-64 rounded-full bg-[var(--tertiary-fixed-dim)]/10 blur-2xl pointer-events-none" />
      </section>

      {/* ── Primary Services Grid ─────────────────────────────────────────────── */}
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
              What We Do
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              Comprehensive Service Portfolio
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)]">
              From critical moisture management to full structural rehabilitation
              — every service is backed by 25+ years of engineering expertise.
            </p>
          </motion.div>

          <div
            ref={serviceCardsRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {primaryServices.map((service, i) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`bg-gradient-to-br ${service.bg} text-white p-8 rounded-2xl shadow-ambient relative overflow-hidden group cursor-pointer`}
              >
                {/* Shimmer on hover */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 rounded-2xl" />

                <div className="text-4xl mb-5">{service.icon}</div>
                <h3 className="font-heading font-bold text-xl mb-3">
                  {service.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <a
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 text-[var(--tertiary-fixed-dim)] font-semibold text-sm hover:gap-3 transition-all duration-300"
                >
                  {service.cta}
                  <span className="text-lg">→</span>
                </a>

                {/* Card number */}
                <div className="absolute top-6 right-8 text-white/10 font-heading font-bold text-7xl select-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Advanced Membrane Systems ─────────────────────────────────────────── */}
      <section id="waterproofing" className="py-24 px-8 bg-[var(--surface)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              Proprietary Technology
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              Advanced Membrane Systems
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)] mb-8">
              Our proprietary 7-layer application process creates an
              impenetrable barrier against hydrostatic pressure. We don&apos;t
              just coat surfaces; we integrate a protective shield into the
              concrete matrix.
            </p>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-block bg-[var(--primary)] text-white px-8 py-4 rounded-xl font-semibold shadow-ambient hover:bg-[var(--primary-container)] transition-colors duration-300"
            >
              Request a Demo
            </motion.a>
          </motion.div>

          {/* Right — feature chips */}
          <div
            ref={membraneRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {membraneFeatures.map((f, i) => (
              <div
                key={i}
                className="bg-[var(--surface-container-lowest)] p-6 rounded-xl border border-[var(--outline-variant)]/30 shadow-ambient"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h4 className="font-heading font-bold text-base text-[var(--primary)] mb-2">
                  {f.title}
                </h4>
                <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Structural Integrity Repair ───────────────────────────────────────── */}
      <section className="py-24 px-8 bg-[var(--surface-container-low)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              Structural Repair
            </p>
            <h2 className="text-heading-md text-[var(--primary)]">
              Structural Integrity Repair
            </h2>
            <p className="text-body-lg text-[var(--on-surface-variant)]">
              Utilizing advanced carbon-fiber wrapping and epoxy resin
              injections, we restore load-bearing capacity to structures
              compromised by age or environmental stress.
            </p>
          </motion.div>

          <div ref={repairRef} className="max-w-4xl mx-auto flex flex-col gap-6">
            {repairServices.map((s, i) => (
              <div
                key={i}
                className="flex items-start gap-6 bg-[var(--surface-container-lowest)] p-8 rounded-2xl shadow-ambient border border-[var(--outline-variant)]/20"
              >
                <div className="text-4xl shrink-0">{s.icon}</div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-[var(--primary)] mb-2">
                    {s.title}
                  </h4>
                  <p className="text-body-lg text-[var(--on-surface-variant)]">
                    {s.desc}
                  </p>
                </div>
                {/* Accent bar */}
                <div className="ml-auto shrink-0 w-1 self-stretch rounded-full bg-gradient-to-b from-[var(--tertiary-fixed-dim)] to-transparent opacity-60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Total Property Restoration ────────────────────────────────────────── */}
      <section className="py-24 px-8 bg-[var(--surface)] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Holistic restoration card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="relative bg-signature-gradient text-white p-10 rounded-3xl shadow-ambient overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
            <p className="text-label-md text-[var(--tertiary-fixed-dim)] mb-3">
              Holistic Approach
            </p>
            <h3 className="font-heading font-bold text-2xl mb-4">
              Total Property Restoration
            </h3>
            <p className="text-white/80 leading-relaxed text-sm mb-6">
              Our holistic approach combines structural fortification with
              high-performance aesthetic finishes to extend building lifespan by
              decades.
            </p>
            <blockquote className="border-l-2 border-[var(--tertiary-fixed-dim)] pl-4 italic text-white/70 text-sm">
              &ldquo;A comprehensive diagnostic protocol using thermal imaging
              and moisture mapping to identify structural vulnerabilities before
              they manifest.&rdquo;
            </blockquote>
          </motion.div>

          {/* Diagnostic CTA */}
          <motion.div
            ref={diagnosticRef}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
          >
            <p className="text-label-md text-[var(--on-surface-variant)] mb-3">
              Early Detection
            </p>
            <h3 className="font-heading font-bold text-2xl text-[var(--primary)] mb-4">
              Schedule Your Diagnostic Inspection
            </h3>
            <p className="text-body-lg text-[var(--on-surface-variant)] mb-8">
              Early detection saves millions in structural damages. Book a
              professional diagnostic inspection with thermal imaging and
              moisture mapping today.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="tel:+919100000000"
                className="inline-flex items-center gap-3 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-8 py-4 rounded-xl font-bold shadow-ambient hover:bg-yellow-400 transition-colors duration-300"
              >
                <span>📞</span> Call Now
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/919100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[var(--primary)] text-white px-8 py-4 rounded-xl font-bold shadow-ambient hover:bg-[var(--primary-container)] transition-colors duration-300"
              >
                <span>💬</span> WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────────── */}
      <footer className="bg-[var(--primary)] text-white py-16 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="font-heading font-bold text-2xl mb-3">SealRight</div>
            <p className="text-white/70 text-sm leading-relaxed">
              Chennai&apos;s authority in waterproofing engineering and
              structural health restoration. Building reliability since 2012.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Solutions</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="#waterproofing" className="hover:text-white transition-colors">Terrace Defense</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Basement Tanking</a></li>
              <li><a href="#grouting" className="hover:text-white transition-colors">Negative Pressure Grouting</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="/services" className="hover:text-white transition-colors">Recent Projects</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">Our Philosophy</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact Engineering</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-4">Contact</h4>
            <p className="text-white/70 text-sm mb-1">Chennai Head Office</p>
            <p className="text-white/70 text-sm">123, Anna Salai, Chennai, TN 600002</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
          <span>© 2024 SealRight Waterproofing Chennai.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
