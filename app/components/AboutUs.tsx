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

export default function AboutUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image parallax
      gsap.to(".hero-image", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Stats counters
      if (statsRef.current) {
        const counters = statsRef.current.querySelectorAll(".stat-value");
        counters.forEach((counter) => {
          const target = parseFloat(counter.getAttribute("data-target") || "0");
          gsap.fromTo(
            counter,
            { innerText: 0 },
            {
              innerText: target,
              duration: 2,
              snap: { innerText: 0.1 },
              ease: "power2.out",
              scrollTrigger: {
                trigger: counter,
                start: "top 90%",
                once: true,
              },
            }
          );
        });
      }

      // Timeline reveal
      gsap.from(".timeline-item", {
        opacity: 0,
        x: (i) => (i % 2 === 0 ? -40 : 40),
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 80%",
          once: true,
        },
      });

      // Pillars staggered entrance
      gsap.from(".pillar-card", {
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".pillars-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white overflow-hidden">
      
      {/* Section 1: Hero - Engineering Excellence */}
      <section className="relative pt-24 pb-20 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto hero-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed rounded-full text-on-primary-fixed text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Established 1999
              </div>
              <h1 className="text-5xl md:text-8xl font-extrabold text-primary leading-[1.05] tracking-tight mb-8">
                Defining the <span className="gradient-text">Gold Standard</span> in Structural Protection.
              </h1>
              <p className="text-xl text-on-surface-variant leading-relaxed max-w-2xl mb-12 font-medium">
                SealRight (Sri Sai Foundation) is more than a waterproofing company. We are Chennai&apos;s specialist engineers dedicated to the longevity of your architectural investments through scientific restoration and advanced barrier technologies.
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="bg-primary text-on-primary px-10 py-5 rounded-xl font-bold hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 active:scale-95">
                  Explore Our Legacy
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                        <Image 
                          src={`https://lh3.googleusercontent.com/aida-public/AB6AXuDQ7Wyf13PcKr3lZmnY8A9K3oDfkZZkyC_AYcklragup7pNOHpA7vwPb_XLR_956TLT2WiK0vX7fDX9wqvaPyd7-pQkJZrSl0MvuTJjCHmCnEHMwiOxEhsG4aQ7ojsIEUxPyv4jSnkWKHBCHYRnoHoxvkX2fodFgcbOricRWZgSblZwxa6TDjpI1Wd0UtP-kSh1d_2v7YEFfSA7PFSqOwe4rkmLqgYcjrEVbbanSvRhtOIC1bo-nhaBJDJ_gWdPIg1Jp2SMolSjcS42`}
                          alt="Client"
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-on-surface-variant">Trusted by 2,500+ Property Owners</p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="lg:col-span-5 relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="aspect-[1/1.2] rounded-3xl overflow-hidden shadow-2xl relative"
            >
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvdEDpXYk1W3Dh59dEEUf-OSL1tf4h4ieEdum4SZ2ZmtiWtIPTOOf0sfR0ujwemRK5xyqcBAzWCc-ln8St9wemJzAx2VRHrEOJA76gnIuC95CZMie9og8RuA_Q63nCJAgw2NDtqAHTxXcADZbn3RazJKx0YTKV9tmGs8B7T3grXTp3B8EBcuIQsFFJwL8yn3nOkXXFs-HAgKrp1Z40cVKQCE67I7Z7UxtuUVtRCwbUBax1yS5PeLQHJPzYvv8dMq8FE6MMvoPN1JjF"
                alt="Architectural Excellence"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </motion.div>
            
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -left-10 bg-white p-10 rounded-3xl shadow-2xl border border-surface-container-high hidden md:block z-20"
            >
              <div className="flex flex-col">
                <span className="text-6xl font-black text-primary leading-none">25<span className="text-tertiary-fixed-dim">+</span></span>
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] mt-2">Years of Proven Mastery</span>
                <div className="mt-6 flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="material-symbols-outlined text-yellow-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Dynamic Experience Section */}
      <section className="bg-primary text-white py-28 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { target: 2.5, suffix: "K", label: "Structural Projects Successfully Restored" },
              { target: 100, suffix: "%", label: "Technical Success Rate in Leak Sealing" },
              { target: 50, suffix: "+", label: "Certified Structural Engineering Experts" },
              { target: 10, suffix: "Y", label: "Comprehensive Performance Warranty" },
            ].map((stat, i) => (
              <div key={i} className={`${i === 0 ? "pb-12 md:pb-0 md:pr-8" : i === 3 ? "pt-12 md:pt-0 md:pl-8" : "py-12 md:py-0 md:px-8"}`}>
                <h3 className="text-6xl font-black mb-2 flex items-center justify-center md:justify-start">
                  <span className="stat-value" data-target={stat.target}>{stat.target}</span>
                  <span className="text-tertiary-fixed-dim">{stat.suffix}</span>
                </h3>
                <p className="text-white/60 font-medium text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Journey - Timeline */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-on-surface-variant font-bold uppercase tracking-widest text-xs mb-4 block">The SealRight Narrative</span>
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-6">A Legacy Carved in Concrete</h2>
          <p className="text-on-surface-variant leading-relaxed">
            Since our inception, we&apos;ve transitioned from local contractors to regional leaders in structural forensics and waterproofing technology.
          </p>
        </div>

        <div className="relative timeline-container">
          {/* Timeline Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-surface-container-highest hidden md:block"></div>
          
          <div className="space-y-24">
            {/* Item 1 */}
            <div className="relative grid md:grid-cols-2 gap-12 items-center timeline-item">
              <div className="md:text-right">
                <div className="inline-block px-4 py-1 bg-surface-container-high rounded text-primary font-bold text-lg mb-4">1999</div>
                <h4 className="text-2xl font-extrabold text-primary mb-3">The Foundation</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Sri Sai Foundation is established in Chennai with a singular vision: to solve the city&apos;s complex coastal waterproofing challenges through engineering rigor.
                </p>
              </div>
              <div className="hidden md:flex justify-center absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white border border-primary"></div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-64 bg-surface-container-low border border-surface-container-high p-4">
                <div className="w-full h-full rounded-xl bg-surface-container-highest flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-6xl opacity-20">architecture</span>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="relative grid md:grid-cols-2 gap-12 items-center timeline-item reverse">
              <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-lg h-64 bg-surface-container-low border border-surface-container-high p-4">
                <div className="w-full h-full rounded-xl bg-surface-container-highest flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-6xl opacity-20">science</span>
                </div>
              </div>
              <div className="hidden md:flex justify-center absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white border border-primary"></div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-block px-4 py-1 bg-surface-container-high rounded text-primary font-bold text-lg mb-4">2010</div>
                <h4 className="text-2xl font-extrabold text-primary mb-3">Technical Expansion</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Introduction of specialized PU Pressure Injection and Micro-Concrete systems, expanding our scope to deep structural restoration for industrial skyscrapers.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="relative grid md:grid-cols-2 gap-12 items-center timeline-item">
              <div className="md:text-right">
                <div className="inline-block px-4 py-1 bg-tertiary-fixed-dim rounded text-on-tertiary-fixed font-bold text-lg mb-4">Present</div>
                <h4 className="text-2xl font-extrabold text-primary mb-3">SealRight Brand Evolution</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Consolidating 25 years of trust under the SealRight brand, now utilizing AI-driven thermal imaging for non-invasive leak detection.
                </p>
              </div>
              <div className="hidden md:flex justify-center absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white border border-primary animate-pulse"></div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-64 bg-surface-container-low border border-surface-container-high p-4">
                <div className="w-full h-full rounded-xl bg-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-6xl opacity-40">verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Us - Pillars of Trust */}
      <section className="bg-surface-container-lowest py-32 border-y border-surface-container-high">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-4xl font-black text-primary leading-tight mb-8">Built on Four Unwavering Pillars</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-10">
                We don&apos;t just provide services; we provide peace of mind through a methodical approach to engineering.
              </p>
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group active:scale-95">
                Download Company Profile
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">download</span>
              </button>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 pillars-grid">
              {[
                { icon: "engineering", title: "Rigorous Engineering", desc: "Our technicians aren't just laborers; they are trained specialists in polymer chemistry and structural mechanics." },
                { icon: "biotech", title: "Scientific Diagnosis", desc: "We use moisture mapping and infrared thermography to identify the root cause before proposing a solution." },
                { icon: "workspace_premium", title: "Grade-A Materials", desc: "Exclusive partnerships with global leaders like BASF, Fosroc, and Sika ensure your structure gets the best." },
                { icon: "support_agent", title: "Lifecycle Support", desc: "A SealRight project is a lifelong commitment. We provide annual inspections to ensure continued performance." },
              ].map((pillar, i) => (
                <div key={i} className="bg-white p-10 rounded-3xl border border-surface-container-high hover:shadow-xl hover:shadow-primary/5 transition-all pillar-card">
                  <div className="w-14 h-14 bg-primary-container rounded-2xl flex items-center justify-center text-primary mb-8">
                    <span className="material-symbols-outlined text-3xl">{pillar.icon}</span>
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-4">{pillar.title}</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="bg-primary rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 border border-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 border border-white rounded-full translate-x-1/3 translate-y-1/3"></div>
          </div>
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Your Building Deserves Permanence.</h2>
            <p className="text-white/70 text-xl mb-12 font-medium">Schedule a forensic structural analysis today with Chennai&apos;s most trusted experts.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="tel:+919840000000"
                className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 hover:shadow-2xl transition-all group"
              >
                <span className="material-symbols-outlined text-[#25D366] group-hover:scale-110 transition-transform">call</span>
                Call +91 98400 00000
              </a>
              <a
                href="https://wa.me/919840000000"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 hover:shadow-2xl transition-all group"
              >
                <svg className="w-6 h-6 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
