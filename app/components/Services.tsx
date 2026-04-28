"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for hero image
      gsap.to(".hero-image", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Staggered entrance for bento grid cards
      gsap.from(".bento-card", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 80%",
          once: true,
        },
      });

      // Deep dive section animations
      const sections = gsap.utils.toArray(".deep-dive-section") as HTMLElement[];
      sections.forEach((section) => {
        gsap.from(section.querySelector(".number-bg"), {
          opacity: 0,
          scale: 0.8,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            once: true,
          },
        });
        
        gsap.from(section.querySelector(".deep-dive-content"), {
          opacity: 0,
          x: section.classList.contains("reverse") ? 50 : -50,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            once: true,
          },
        });

        gsap.from(section.querySelector(".deep-dive-image"), {
          opacity: 0,
          scale: 0.95,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white overflow-hidden">
      {/* Section 1: Hero Header */}
      <header className="relative hero-section h-[70vh] md:h-[80vh] flex items-center overflow-hidden bg-[#001e40]">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf6UIrI1U4TJrqv-h5Qi3hJhDfCuglKN28pDV-B1BglQ0zmaVx4boiyzzJ0X7j24-qzCNAjf-ArvMaFnVXACPKlRsxZpopWDoBiWE2cCI2v0z_nivq6KNQ9hlto73kAokujA9V3uD-5laCEl3femAbQgiQMyiMqBFYGlLx1aFGE34Ky3zhIx1nk76At_PlKjFuJhCERyDHP3IZ70QKrGnn8-1HcV_g7lzqxvYfopsud8UDcf4WgaZHXwc2N2eeg1qODZu5vplKeQ89"
            alt="Hero Background"
            fill
            className="object-cover opacity-40 mix-blend-overlay hero-image"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-transparent to-primary"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-bold tracking-[0.3em] mb-6 uppercase px-3 py-1 rounded-full border border-yellow-500/20">
              OUR EXPERTISE
            </span>
            <h1 className="text-6xl md:text-8xl font-extrabold text-white tracking-tighter mb-8 leading-[1]">
              Comprehensive <br />
              <span className="text-yellow-500">Protection</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100/70 max-w-2xl font-normal leading-relaxed">
              Precision engineering and advanced material science to safeguard your structural assets against Chennai&apos;s extreme weather.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Section 2: Services Bento Grid */}
      <section className="py-24 bg-white px-6 md:px-12 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bento-grid">
            
            {/* Waterproofing Solutions - Large Card */}
            <div className="md:col-span-8 group relative overflow-hidden rounded-[2.5rem] bg-surface-container-low p-10 md:p-14 transition-all hover:shadow-ambient service-card-hover border border-white bento-card">
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-8 bg-white w-20 h-20 flex items-center justify-center rounded-2xl shadow-sm">
                   <span className="material-symbols-outlined text-5xl text-primary">water_damage</span>
                </div>
                <h3 className="text-3xl font-extrabold text-primary mb-4">Waterproofing Solutions</h3>
                <p className="text-slate-600 max-w-md leading-relaxed text-lg mb-8">
                  Complete moisture management for critical areas using military-grade membranes and nanotechnology coatings.
                </p>
                <a className="mt-auto inline-flex items-center text-primary font-bold hover:gap-3 transition-all group/link" href="#waterproofing">
                  View Technical Systems 
                  <span className="material-symbols-outlined ml-2 transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                </a>
              </div>
              <div className="absolute right-0 bottom-0 w-1/2 h-full hidden lg:block overflow-hidden">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBMWHOJt66ISv1XRNEMFdd6ZAT9Dn1fYAGDholZ3-zeYIrRRM6yPcfaSFqgFBAFeb-fas98wkpX3qhPfEhrP3tUw8DpM5DquZ4Pf0T5_zgXtIok6ktwxfff0iWWc60OxJ-xtJK9a0s5fYYBkseQl_Kekl1FA4tTJXrQF0hvndh9qRTZ3pHGqlSPsKq3gutb8ItU8Yg4lNTO6LYsZfrTWhmoR_iO5m63EaPTXX6Ne6rh2e-Et87u1qowV9-L_hnJIUFq7yI43rCeNal"
                  alt="Waterproofing"
                  fill
                  className="object-cover service-image transition-transform duration-700"
                />
              </div>
            </div>

            {/* Structural Grouting - Dark Card */}
            <div className="md:col-span-4 bg-primary text-white p-10 md:p-12 rounded-[2.5rem] flex flex-col justify-between shadow-ambient hover:shadow-premium-hover transition-all bento-card">
              <div>
                <span className="material-symbols-outlined text-5xl text-yellow-500 mb-8">architecture</span>
                <h3 className="text-2xl font-bold mb-4">Structural Grouting</h3>
                <p className="text-blue-100/70 leading-relaxed">
                  High-tensile reinforcement for weakened structural elements using specialized micro-concrete polymers.
                </p>
              </div>
              <div className="mt-12 pt-8 border-t border-white/10">
                <span className="text-[10px] font-bold tracking-[0.2em] block mb-3 uppercase text-yellow-500">ADVANTAGE</span>
                <p className="text-sm font-medium leading-relaxed">Structural recovery without the need for extensive demolition or reconstruction.</p>
              </div>
            </div>

            {/* Facade Restoration - Small Card */}
            <div className="md:col-span-5 bg-surface-container-low p-10 rounded-[2.5rem] flex flex-col justify-between border border-white group service-card-hover bento-card">
              <div>
                <div className="mb-8 bg-white w-16 h-16 flex items-center justify-center rounded-2xl shadow-sm">
                  <span className="material-symbols-outlined text-5xl text-primary">home_repair_service</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Facade Restoration</h3>
                <p className="text-slate-600 leading-relaxed mb-8">
                  Rejuvenating aged architecture through deep structural cleaning and protective aesthetic coatings.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden h-48 relative">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6RsSY85z4DpdEET_CW3od_WFo-oMMXQmLE40Ki6bv04fphN29mHBgMabg953Kpmq2V9C5HqzqfJTUrhieyKKF7uuWc1XEnFWfMsKFxSlPm6S59QPXAh1lLJPaDPmBwhR_vLs2m9lEtw5eQzMyD162NO8Bmd1NZgjJp_vLSU4IB5N8OArsVU-XIWzziQcrVnUnL84OsEBnC-mh4XPovpqIW93TbffGVIZVRmn2WOC22X_TVS0m-2QIEbRBgyVJOK3o_LqITkQ6BM6I"
                  alt="Facade Restoration"
                  fill
                  className="object-cover service-image transition-transform duration-700"
                />
              </div>
            </div>

            {/* Industrial Flooring - Wide Card */}
            <div className="md:col-span-7 bg-white p-10 md:p-14 rounded-[2.5rem] shadow-ambient flex flex-col md:flex-row gap-10 items-center hover:shadow-premium-hover transition-all border border-slate-100 bento-card">
              <div className="flex-1">
                <span className="material-symbols-outlined text-5xl text-primary mb-8">format_paint</span>
                <h3 className="text-2xl font-bold text-primary mb-4">Industrial Flooring</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Heavy-duty epoxy and PU flooring solutions designed for logistics hubs and pharmaceutical manufacturing plants.
                </p>
                <div className="flex gap-4">
                  <span className="bg-blue-50 text-primary text-[10px] px-3 py-1 rounded-full font-bold uppercase">Anti-Skid</span>
                  <span className="bg-blue-50 text-primary text-[10px] px-3 py-1 rounded-full font-bold uppercase">Chemical Resistant</span>
                </div>
              </div>
              <div className="w-full md:w-56 h-56 rounded-3xl overflow-hidden flex-shrink-0 shadow-lg relative">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM6Y5C9eQCPGot7Iga5v-81WlF7Ljzqttj_oBV9ccuQAjV17z21WYz3vMr8L75LY09rCCi6MFYQ2CDZhWPjMwBM7LQRK_o41_FJB0zSVEJGfa1ya4zNjc5H9qq_0mwxOzejZGNiKWRqoN0M4-DKsj8WKkXhH5UCdZpJ8EXdvYpnrutxNtYrGx9PQiNsWNkcRUc0BuXEOrYQEolWjeGL3jvO9U11lKlzEzubV3bDiPr60Iqb6aMcO_6i9kIKohlusEoB1GxQH5MHeeI"
                  alt="Industrial Flooring"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 3: Deep Dive */}
      <section className="py-32 space-y-48 overflow-hidden bg-slate-50/50">
        
        {/* 01: Advanced Membrane Systems */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative deep-dive-section" id="waterproofing">
          <div className="number-bg -top-12 -left-6">01</div>
          <div className="flex flex-col md:flex-row gap-20 items-center relative z-10">
            <div className="w-full md:w-1/2 relative deep-dive-image">
              <div className="rounded-[3rem] overflow-hidden shadow-ambient group">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWF6eULouk2KWXRqEc_UR4UQgz84PB2gxAdWyhi237P7d1bXcx959xsO5BOYMmhPFs3WQ3Z8zLctxuTV6QC37aWWqytvEBY3SliBQFIcOdUCrXmnkToh5_TyORBEmAgkcyIZfTiPMrJvQiOMVVdNz86jNLADP82p2kBh-3arulkROI4qOxLv5qXpOI8hh8A3TETtReZWASK44fY8g9O4fyYWfJni481CFqveAu0ZJX7__hJqNfrEfzHjU0Zkux7hpuhS7h7CpwNrda"
                  alt="Advanced Membrane Systems"
                  width={600}
                  height={800}
                  className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 deep-dive-content">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-8 leading-tight">Advanced Membrane Systems</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Our proprietary 7-layer application process creates an impenetrable barrier against hydrostatic pressure. We don&apos;t just coat surfaces; we integrate a protective shield into the concrete matrix.
              </p>
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-yellow-500 mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <div>
                    <h4 className="font-bold text-primary text-lg">Crystalline Growth Tech</h4>
                    <p className="text-sm text-slate-500">Closes micro-pores from the inside out.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-yellow-500 mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <div>
                    <h4 className="font-bold text-primary text-lg">PU Elastomeric Layers</h4>
                    <p className="text-sm text-slate-500">Flexes with building thermal movement.</p>
                  </div>
                </div>
              </div>
              <button className="bg-primary text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:shadow-primary/20 transition-all">
                Download Specifications
              </button>
            </div>
          </div>
        </div>

        {/* 02: Structural Integrity Repair */}
        <div className="relative bg-white py-32 border-y border-slate-100 deep-dive-section reverse">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
            <div className="number-bg -top-12 -right-6 text-right">02</div>
            <div className="flex flex-col md:flex-row-reverse gap-20 items-center relative z-10">
              <div className="w-full md:w-1/2 deep-dive-image">
                <div className="rounded-[3rem] overflow-hidden shadow-ambient group">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB278I3xORe-xbR7yLjMJHQWQCwFYEg8jQg52cVARc-yd9MYIeDuah0oZiWu_da6qSfIHLnot4HzpPeTcjjd4uPbK8ya1IYGqqjjIMG72hOYpcrkLM5wdLYMe3SKiWdce6tIj5b4aSJEKiCjmmZtdVuWq47vsMFwhmUJeI0x3pE4rZfRK1CVQbY4zVQ-3JkjTAaoTdudz_GDh0xzgnlDQRvOYTrQa26SKKI2g08Ryav5opeFzrb45oPHNM_8P9T9m5_HDer09Rim0rh"
                    alt="Structural Repair"
                    width={600}
                    height={800}
                    className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 deep-dive-content">
                <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-8 leading-tight">Structural Integrity Repair</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-10">
                  Utilizing advanced carbon-fiber wrapping and epoxy resin injections, we restore load-bearing capacity to structures compromised by age or environmental stress.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-12">
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-primary mb-2">Column Jacketing</h4>
                    <p className="text-xs text-slate-500">Restoring compressive strength to vertical supports.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-primary mb-2">Crack Injection</h4>
                    <p className="text-xs text-slate-500">High-pressure structural epoxy sealing.</p>
                  </div>
                </div>
                <button className="border-2 border-primary text-primary px-10 py-4 rounded-2xl font-bold hover:bg-primary hover:text-white transition-all">
                  Learn Case Studies
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 03: Total Property Restoration */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative deep-dive-section">
          <div className="number-bg -top-12 -left-6">03</div>
          <div className="flex flex-col md:flex-row gap-20 items-center relative z-10">
            <div className="w-full md:w-1/2 relative deep-dive-image">
              <div className="rounded-[3rem] overflow-hidden shadow-ambient group">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBteXX6qSXc6T71Jmo0_J7-tlvuDzYLK1H7yZIG0c8KCW6fXiBeeMzNqEnT2GiWi5EZnafbFXRYI-bGRLGYNpY0mWpQGGrAPpORAQqSMzjWcNoaY1hatDRf7_kT93Wlf5_sEiVp8858Vg04Uch0h7P5-NQRAidfoupzdMmDEGUMh6w92o2jrKOzTCEIorLir3djd5YS5q2g0FO2UsxlYYTNUgNz-Xv7MKHi84Q2ZNb8egC3AsIYWFUlg2jdkRuI_WMWhPC3gJcZbobb"
                  alt="Property Restoration"
                  width={600}
                  height={800}
                  className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 deep-dive-content">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-8 leading-tight">Total Property Restoration</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Our holistic approach combines structural fortification with high-performance aesthetic finishes to extend building lifespan by decades.
              </p>
              <div className="p-8 bg-primary text-white rounded-[2rem] shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="material-symbols-outlined text-yellow-500 text-4xl">verified</span>
                    <span className="text-xl font-bold">The SealRight Audit™</span>
                  </div>
                  <p className="text-blue-100/80 italic leading-relaxed">
                    &quot;A comprehensive diagnostic protocol using thermal imaging and moisture mapping to identify structural vulnerabilities before they manifest.&quot;
                  </p>
                </div>
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Section 4: CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
          <div className="bg-slate-50 p-12 md:p-24 rounded-[3.5rem] relative overflow-hidden shadow-sm border border-slate-100">
            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl font-extrabold text-primary mb-8 tracking-tighter leading-tight">Don&apos;t Wait for the Monsoon.</h2>
              <p className="text-slate-500 text-xl mb-12 max-w-2xl mx-auto font-medium">
                Early detection saves millions in structural damages. Book a professional diagnostic inspection today.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="bg-yellow-500 text-primary px-12 py-5 rounded-2xl font-extrabold text-lg shadow-xl shadow-yellow-500/20 hover:scale-105 transition-transform active:scale-95">
                  Book Inspection Now
                </button>
                <div className="flex gap-3">
                  <a className="w-16 h-16 bg-white text-primary rounded-2xl shadow-ambient flex items-center justify-center hover:bg-slate-50 transition-all border border-slate-100" href="tel:+919100000000">
                    <span className="material-symbols-outlined text-2xl">call</span>
                  </a>
                  <a className="w-16 h-16 bg-[#25D366] text-white rounded-2xl shadow-ambient flex items-center justify-center hover:opacity-90 transition-all" href="https://wa.me/919100000000">
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                  </a>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
            <div className="absolute -left-20 -top-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
