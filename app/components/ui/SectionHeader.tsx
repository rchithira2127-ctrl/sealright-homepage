"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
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
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`max-w-3xl mb-16 ${centered ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p
          className={`text-label-md mb-3 ${
            light ? "text-[var(--tertiary-fixed-dim)]" : "text-[var(--on-surface-variant)]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-heading-md ${
          light ? "text-white" : "text-[var(--primary)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-body-lg mt-2 ${
            light ? "text-white/70" : "text-[var(--on-surface-variant)]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
