"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const trustBadges = [
  { icon: "verified", label: "Long-lasting solutions" },
  { icon: "groups", label: "Experienced team" },
  { icon: "verified_user", label: "Reliable service" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden bg-[var(--primary)]">
      {/* Background Section */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover opacity-30" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqlilFB4dVt678vGx6082kv2uBVLqJsGHSDYOCIt9dn81Fcw4nX4xVOICGc2fsrV5vYhG6HnOY62-_JipaNSIOAa5Vz1vfwmDwhgy7bV374DN3PS-LwBGJD6dfrtXAjZpLqks_zVoXkeDiYt7rQ_NlZTxKfqbIMs4oQRIjj5smHQR20y96eIedDb0F2Gql0C1of3UhPVeU1atpK6-GFXA1x-ExBQxLHgdBtNCEdzZshlLS5cZz6zmodIX6OXFzhL5EvSmjJzIjhMeX" 
          alt="Damaged concrete ceiling" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] via-[var(--primary)]/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] text-xs font-bold rounded-full mb-6 uppercase tracking-widest">
            PREMIUM PROTECTION
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Water Leakage Problems? <span className="text-[var(--tertiary-fixed-dim)]">We Fix It Right.</span>
          </h1>
          <p className="text-xl text-blue-100/80 mb-10 leading-relaxed font-light">
            Trusted waterproofing experts in Chennai providing engineering-grade solutions to protect your structural integrity.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-8 py-4 rounded-xl font-bold text-lg hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-yellow-500/10">
              Get Free Inspection
            </button>
            <a 
              href="tel:+919840000000"
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined" data-icon="call">call</span>
              Call Now
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-8">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-3 text-white/70">
                <span className="material-symbols-outlined text-[var(--tertiary-fixed-dim)]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {badge.icon}
                </span>
                <span className="text-sm font-medium">{badge.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:block relative"
        >
          <div className="aspect-square bg-gradient-to-br from-blue-400 to-blue-800 rounded-3xl overflow-hidden shadow-2xl rotate-3 relative group transition-transform hover:rotate-0">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwNopLa8jCZGWeJtLjRh2tqOme2Q1gSRlKgEni0N6_YWOh6aoPEcnuaoJpAUkv6FtoH40Z6H2w5QNE4lFUVj_i6JN2U6b51_aYqBS1HUhqeDUBhn4RzR5O8nAvt-MCPhq1Q0IlnllITBGY882h7TZxzF43HitQ6Gdz1slqHeUHH4fT94aYA1eFBWzz7huKAW4SLxxUDDMRRKL4IzTLAsfj26UT8VIO6-ZDFNAhqE7OVa9rAZjRizgTlNQblB7z7q7VuAXoNDxeZebO" 
              alt="Technician applying coating" 
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur rounded-2xl">
              <p className="text-[var(--primary)] font-bold text-lg leading-tight">Serving 500+ Happy Homes across Chennai</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
