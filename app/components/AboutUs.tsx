"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutUs() {
  const statsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Stat Counters Animation
    if (statsRef.current) {
      const stats = statsRef.current.children;
      gsap.fromTo(
        stats,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Timeline Animation
    if (timelineRef.current) {
      const timelineItems = timelineRef.current.children;
      gsap.fromTo(
        timelineItems,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
          },
        }
      );
    }

    // Pillars Animation
    if (pillarsRef.current) {
      const pillarCards = pillarsRef.current.children;
      gsap.fromTo(
        pillarCards,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section id="about" className="py-24 px-8 bg-[var(--surface-container-low)]">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-label-md text-[var(--on-surface-variant)] mb-4 tracking-[0.1em] uppercase">About Our Story</h2>
            <h3 className="text-heading-md text-[var(--primary)] mb-6">
              SealRight is more than a waterproofing company.
            </h3>
            <p className="text-body-lg text-[var(--on-surface-variant)] leading-relaxed">
              We are Chennai's specialist engineers dedicated to the longevity of your architectural investments through scientific restoration and advanced barrier technologies. Trusted by 2,500+ Property Owners.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { value: "2.5K", label: "Structural Projects Successfully Restored" },
            { value: "100%", label: "Technical Success Rate in Leak Sealing" },
            { value: "50+", label: "Certified Structural Engineering Experts" },
            { value: "10Y", label: "Comprehensive Performance Warranty" },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-[var(--surface)] rounded-xl shadow-sm border border-[var(--outline-variant)]/20">
              <div className="text-display-lg text-[var(--primary)] mb-2">{stat.value}</div>
              <div className="text-sm font-sans font-semibold text-[var(--on-surface-variant)]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Legacy Timeline */}
        <div className="mb-24">
          <h3 className="text-heading-md text-[var(--primary)] mb-12 text-center">A Legacy Carved in Concrete</h3>
          <div ref={timelineRef} className="max-w-3xl mx-auto relative border-l-2 border-[var(--primary-fixed)] ml-4 md:ml-auto md:mr-auto pl-8 md:pl-12">
            {[
              {
                title: "The Foundation",
                desc: "Sri Sai Foundation is established in Chennai with a singular vision: to solve the city's complex coastal waterproofing challenges through engineering rigor."
              },
              {
                title: "Technical Expansion",
                desc: "Introduction of specialized PU Pressure Injection and Micro-Concrete systems, expanding our scope to deep structural restoration for industrial skyscrapers."
              },
              {
                title: "SealRight Brand Evolution",
                desc: "Consolidating 25 years of trust under the SealRight brand, now utilizing AI-driven thermal imaging for non-invasive leak detection."
              }
            ].map((item, i) => (
              <div key={i} className="mb-12 relative">
                <div className="absolute -left-[41px] md:-left-[57px] top-1 w-4 h-4 rounded-full bg-[var(--tertiary-fixed-dim)] border-4 border-[var(--surface-container-low)]"></div>
                <h4 className="font-heading font-bold text-xl text-[var(--primary)] mb-2">{item.title}</h4>
                <p className="text-body-lg text-[var(--on-surface-variant)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Four Pillars */}
        <div>
          <h3 className="text-heading-md text-[var(--primary)] mb-12 text-center">Built on Four Unwavering Pillars</h3>
          <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Rigorous Engineering", desc: "Our technicians aren't just laborers; they are trained specialists in polymer chemistry and structural mechanics." },
              { title: "Scientific Diagnosis", desc: "We use moisture mapping and infrared thermography to identify the root cause before proposing a solution." },
              { title: "Grade-A Materials", desc: "Exclusive partnerships with global leaders like BASF, Fosroc, and Sika ensure your structure gets the best." },
              { title: "Lifecycle Support", desc: "A SealRight project is a lifelong commitment. We provide annual inspections to ensure continued performance." }
            ].map((pillar, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(25, 28, 29, 0.05)" }}
                className="bg-[var(--surface-container-lowest)] p-8 rounded-xl transition-all duration-300"
              >
                <div className="text-2xl mb-4 text-[var(--tertiary-fixed-dim)]">✦</div>
                <h4 className="font-heading font-bold text-xl text-[var(--primary)] mb-3">{pillar.title}</h4>
                <p className="text-body-lg text-[var(--on-surface-variant)]">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
