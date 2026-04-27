"use client";

import { motion } from "framer-motion";

const ctaLinks = [
  {
    href: "tel:+910000000000",
    label: "Call +91 90000 00000",
    icon: "call",
    className: "bg-white text-[var(--primary)] hover:shadow-2xl",
  },
  {
    href: "https://wa.me/910000000000",
    label: "WhatsApp Now",
    icon: "chat",
    className: "bg-[#25D366] text-white hover:shadow-2xl",
    iconFill: true,
  },
];

export default function CTABanner() {
  return (
    <section className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--primary-container)] rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          {/* Decorative icon */}
          <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[15rem] text-white">
              water_drop
            </span>
          </div>

          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-6xl font-extrabold text-white mb-8"
            >
              Get Free Site Inspection Today
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl text-white/70 mb-12 max-w-2xl mx-auto"
            >
              Stop worrying about leaks. Let our experts assess your property
              for free and provide a detailed structural health report.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {ctaLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg transition-all ${link.className}`}
                  target={link.href.startsWith("https") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("https")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <span
                    className="material-symbols-outlined"
                    style={
                      link.iconFill
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                  >
                    {link.icon}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
