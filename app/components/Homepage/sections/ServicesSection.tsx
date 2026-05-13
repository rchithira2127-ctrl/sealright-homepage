"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "../../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

interface Service {
  icon: string;
  title: string;
  description: string;
  href: string;
}

const services: Service[] = [
  {
    icon: "opacity",
    title: "Waterproofing",
    description: "Complete terrace, bathroom, and basement sealing solutions.",
    href: "/services#waterproofing",
  },
  {
    icon: "architecture",
    title: "Micro Concrete",
    description:
      "Structural repairs for beams and columns using high-strength mortars.",
    href: "/services#grouting",
  },
  {
    icon: "foundation",
    title: "Building Renovation",
    description: "Structural and aesthetic renovation solutions for modernizing buildings.",
    href: "/services",
  },
  {
    icon: "grid_view",
    title: "Epoxy Flooring",
    description:
      "Durable, chemical-resistant industrial flooring solutions.",
    href: "/services#flooring",
  },
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={service.href}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-[var(--surface-container-lowest)] p-8 rounded-2xl hover:bg-[var(--primary)] group transition-colors duration-300 shadow-ambient border border-[var(--outline-variant)]/20 h-full cursor-pointer"
      >
        <div className="w-16 h-16 bg-[var(--primary-fixed,#d5e3ff)] rounded-xl flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
          <span className="material-symbols-outlined text-[var(--primary)] group-hover:text-white text-3xl">
            {service.icon}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-[var(--primary)] group-hover:text-white mb-4 transition-colors">
          {service.title}
        </h3>
        <p className="text-[var(--on-surface-variant)] group-hover:text-white/80 transition-colors">
          {service.description}
        </p>
      </motion.div>
    </Link>
  );
}

export default function ServicesSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    gsap.fromTo(
      Array.from(cardsRef.current.children),
      { opacity: 0, scale: 0.95, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 78%",
          once: true,
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="services" className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <SectionHeader
            eyebrow="CORE CAPABILITIES"
            title="Structural Protection"
            centered={false}
            showAccent={false}
          />
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/services"
              className="flex items-center gap-2 text-[var(--primary)] font-bold hover:gap-4 transition-all group shrink-0"
            >
              Explore All Services{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </motion.div>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
