"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";

const trustBadges = [
  { icon: "verified", label: "Long-lasting solutions" },
  { icon: "groups", label: "Experienced team" },
  { icon: "verified_user", label: "Reliable service" },
];

const ctaButtons = [
  {
    href: "#contact",
    label: "Book Free Inspection",
    className:
      "bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] shadow-[0_8px_24px_rgba(250,189,0,0.35)] hover:brightness-110",
    icon: null,
  },
  {
    href: "tel:+919840000000",
    label: "Call +91 98400 00000",
    className:
      "bg-[#1E3A5F] text-white hover:brightness-110",
    icon: null,
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {
  const orbsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!orbsRef.current) return;
    const orbs = Array.from(orbsRef.current.children) as HTMLElement[];
    gsap.to(orbs, {
      y: "-=20",
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.8,
    });
  }, []);

  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden bg-[var(--primary)]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqlilFB4dVt678vGx6082kv2uBVLqJsGHSDYOCIt9dn81Fcw4nX4xVOICGc2fsrV5vYhG6HnOY62-_JipaNSIOAa5Vz1vfwmDwhgy7bV374DN3PS-LwBGJD6dfrtXAjZpLqks_zVoXkeDiYt7rQ_NlZTxKfqbIMs4oQRIjj5smHQR20y96eIedDb0F2Gql0C1of3UhPVeU1atpK6-GFXA1x-ExBQxLHgdBtNCEdzZshlLS5cZz6zmodIX6OXFzhL5EvSmjJzIjhMeX"
          alt="Water damaged ceiling interior"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] via-[var(--primary)]/80 to-transparent" />
      </div>

      {/* Floating orbs (GSAP) */}
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-[var(--tertiary-fixed-dim)]/10 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute top-1/2 right-1/3 w-32 h-32 rounded-full bg-[var(--primary-container)]/30 blur-2xl" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Left content — staggered container */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block px-4 py-1.5 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] text-xs font-bold rounded-full mb-6"
          >
            PREMIUM PROTECTION
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
          >
            Water Leakage Problems?{" "}
            <span className="text-[var(--tertiary-fixed-dim)]">
              We Fix It Right.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-xl text-blue-100/80 mb-10 leading-relaxed font-light"
          >
            Trusted waterproofing experts in Chennai providing engineering-grade
            solutions to protect your structural integrity.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            {ctaButtons.map((btn) => (
              <motion.a
                key={btn.label}
                href={btn.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all ${btn.className}`}
              >
                {btn.icon && (
                  <span className="material-symbols-outlined">{btn.icon}</span>
                )}
                {btn.label}
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="mt-16 flex flex-wrap gap-8"
          >
            {trustBadges.map((badge) => (
              <div key={badge.icon} className="flex items-center gap-3 text-white/70">
                <span
                  className="material-symbols-outlined text-[var(--tertiary-fixed-dim)]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {badge.icon}
                </span>
                <span className="text-sm font-medium">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right image card */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          animate="show"
          className="hidden md:block relative"
        >
          <motion.div
            whileHover={{ rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotate: 3 }}
            className="aspect-square bg-gradient-to-br from-blue-400 to-blue-800 rounded-3xl overflow-hidden shadow-2xl relative group"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwNopLa8jCZGWeJtLjRh2tqOme2Q1gSRlKgEni0N6_YWOh6aoPEcnuaoJpAUkv6FtoH40Z6H2w5QNE4lFUVj_i6JN2U6b51_aYqBS1HUhqeDUBhn4RzR5O8nAvt-MCPhq1Q0IlnllITBGY882h7TZxzF43HitQ6Gdz1slqHeUHH4fT94aYA1eFBWzz7huKAW4SLxxUDDMRRKL4IzTLAsfj26UT8VIO6-ZDFNAhqE7OVa9rAZjRizgTlNQblB7z7q7VuAXoNDxeZebO"
              alt="Professional waterproofing technician applying polymer coating"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur rounded-2xl">
              <p className="text-[var(--primary)] font-bold text-lg leading-tight">
                Serving 500+ Happy Homes across Chennai
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
