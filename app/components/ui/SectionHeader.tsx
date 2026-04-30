"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  showAccent?: boolean;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as number[] },
  },
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  showAccent = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`max-w-3xl ${centered ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span
          className={`nav-label inline-block font-bold mb-4 uppercase tracking-widest text-xs ${
            light ? "text-[var(--tertiary-fixed-dim)]" : "text-[var(--primary)]"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-4xl md:text-5xl font-extrabold mb-4 leading-tight ${
          light ? "text-white" : "text-[var(--primary)]"
        }`}
      >
        {title}
      </h2>
      
      {showAccent && (
        <div className={`h-1.5 w-24 bg-[var(--tertiary-fixed-dim)] rounded-full mb-6 ${centered ? "mx-auto" : "mr-auto"}`} />
      )}

      {subtitle && (
        <p
          className={`text-xl font-light leading-relaxed ${
            light ? "text-white/70" : "text-[var(--on-surface-variant)]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
