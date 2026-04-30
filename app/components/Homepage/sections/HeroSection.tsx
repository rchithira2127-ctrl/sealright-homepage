"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const trustBadges = [
  { icon: "verified", label: "Certified Grade-A Materials" },
  { icon: "engineering", label: "Skilled Engineers" },
  { icon: "schedule", label: "On-Time Completion" },
];

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--primary)]/5 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[var(--tertiary-fixed-dim)]/10 rounded-full blur-[100px] -ml-24 -mb-24 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--primary-container)] rounded-full text-[var(--on-primary-container)] text-xs font-black uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse"></span>
              Chennai&apos;s Trusted Shield
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold text-[var(--primary)] tracking-tighter leading-[0.9] mb-10">
              Structural <br />
              Integrity <br />
              <span className="text-[var(--tertiary-fixed-dim)]">Reinforced.</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--on-surface-variant)] leading-relaxed max-w-xl mb-12 font-medium">
              We provide surgical-grade waterproofing and architectural 
              restoration solutions that last for generations.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button className="bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-8 py-4 rounded-xl font-bold text-lg hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-yellow-500/10">
                Get Free Inspection
              </button>
              <a
                href="tel:+919840000000"
                className="bg-white/10 backdrop-blur-md border border-[var(--primary)]/20 text-[var(--primary)] px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[#25D366]" data-icon="call">call</span>
                Call Now
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-16 flex flex-wrap gap-8"
            >
              {trustBadges.map((badge) => (
                <div
                  key={badge.icon}
                  className="flex items-center gap-3 text-[var(--on-surface-variant)]/70"
                >
                  <span
                    className="material-symbols-outlined text-[var(--tertiary-fixed-dim)]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {badge.icon}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-widest">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative rotate-2 group hover:rotate-0 transition-transform duration-700">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwNopLa8jCZGWeJtLjRh2tqOme2Q1gSRlKgEni0N6_YWOh6aoPEcnuaoJpAUkv6FtoH40Z6H2w5QNE4lFUVj_i6JN2U6b51_aYqBS1HUhqeDUBhn4RzR5O8nAvt-MCPhq1Q0IlnllITBGY882h7TZxzF43HitQ6Gdz1slqHeUHH4fT94aYA1eFBWzz7huKAW4SLxxUDDMRRKL4IzTLAsfj26UT8VIO6-ZDFNAhqE7OVa9rAZjRizgTlNQblB7z7q7VuAXoNDxeZebO"
              alt="Professional waterproofing application"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/40 to-transparent" />
          </div>
          
          {/* Floating experience card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl border border-[var(--outline-variant)]/10 hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl font-black text-[var(--primary)]">25+</div>
              <div className="text-xs font-black uppercase tracking-widest text-[var(--on-surface-variant)] leading-tight">
                Years of <br /> Engineering <br /> Mastery
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
