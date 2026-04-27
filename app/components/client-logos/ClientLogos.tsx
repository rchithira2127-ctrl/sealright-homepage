"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ClientLogos() {
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Animation for Client Logos
    if (logosRef.current) {
      const logos = logosRef.current.children;
      gsap.fromTo(
        logos,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: logosRef.current,
            start: "top 85%",
          },
        }
      );
    }
  }, []);

  return (
    <section className="py-16 bg-[var(--surface-container-lowest)] border-b border-[var(--outline-variant)]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <p className="text-center text-label-md text-[var(--on-surface-variant)] mb-8 uppercase tracking-[0.1em]">
          Trusted by leading properties
        </p>
        <div ref={logosRef} className="flex flex-wrap justify-center gap-12 md:gap-24">
          {["DLF", "Prestige", "Puravankara", "Sobha", "TVS"].map((logo, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, color: "var(--primary)" }}
              transition={{ type: "spring", stiffness: 300 }}
              className="font-heading font-bold text-2xl text-[var(--secondary)] grayscale hover:grayscale-0 cursor-pointer transition-colors duration-300"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
