"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Pillar {
  icon: string;
  title: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    icon: "history",
    title: "25+ Years Experience",
    description: "Decades of handling Chennai's unique coastal weather challenges.",
  },
  {
    icon: "construction",
    title: "Industry Materials",
    description:
      "We use only top-tier polymer and PU based sealants for lasting results.",
  },
  {
    icon: "engineering",
    title: "Skilled Team",
    description:
      "In-house trained professionals, no third-party contractors involved.",
  },
  {
    icon: "schedule",
    title: "On-Time Delivery",
    description:
      "Rigid project management ensuring we meet every milestone.",
  },
];

function PillarItem({ pillar }: { pillar: Pillar }) {
  return (
    <div className="flex gap-6">
      <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
        <span className="material-symbols-outlined text-[var(--tertiary-fixed-dim)]">
          {pillar.icon}
        </span>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-2 text-white">{pillar.title}</h4>
        <p className="text-white/60">{pillar.description}</p>
      </div>
    </div>
  );
}

export default function WhyChooseUsSection() {
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pillarsRef.current) return;
    gsap.fromTo(
      Array.from(pillarsRef.current.children),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: pillarsRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="py-24 bg-[var(--primary)] text-white">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left — headline + pillars */}
        <div className="md:col-span-2">
          <p className="text-label-md text-[var(--tertiary-fixed-dim)] font-bold mb-4">
            WHY SEALRIGHT
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-12">
            The Blueprint of <br />
            Excellence
          </h2>
          <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar) => (
              <PillarItem key={pillar.title} pillar={pillar} />
            ))}
          </div>
        </div>

        {/* Right — stat card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[var(--primary-container)] p-10 rounded-3xl flex flex-col justify-center items-center text-center shadow-inner border border-white/5"
        >
          <div className="text-6xl font-extrabold text-[var(--tertiary-fixed-dim)] mb-4">
            10k+
          </div>
          <p className="text-xl font-medium mb-8">
            Gallons of Sealant Applied Each Year
          </p>
          <div className="w-full h-1 bg-white/10 rounded-full mb-8">
            <div className="w-4/5 h-full bg-[var(--tertiary-fixed-dim)] rounded-full" />
          </div>
          <p className="text-white/60 italic text-sm">
            &ldquo;Setting the standard for Chennai&apos;s construction
            protection since 1999.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
