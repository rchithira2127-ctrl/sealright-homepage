"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const guarantees = [
  "Industrial Grade Sealants",
  "10-Year Performance Guarantee",
  "Advanced PU Coating Systems",
];

const beforeAfterImages = [
  {
    src: "https://res.cloudinary.com/deaafsb0j/image/upload/f_auto,q_auto,w_800/v1778309477/seal-right/before_terrace_qjkebl.png",
    alt: "Cracked and leaking terrace before waterproofing treatment",
    label: "Before Treatment",
    labelBg: "bg-red-500",
    border: "border-red-100",
    offset: false,
  },
  {
    src: "https://res.cloudinary.com/deaafsb0j/image/upload/f_auto,q_auto,w_800/v1778309478/seal-right/after_terrace_frq8xh.png",
    alt: "Terrace sealed with smooth waterproofing coating after SealRight treatment",
    label: "After SealRight",
    labelBg: "bg-green-500",
    border: "border-green-100",
    offset: true,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] as number[] },
  }),
};

export default function BeforeAfterSection() {
  return (
    <section className="py-24 bg-[var(--surface-container-low)] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
        {/* Text column */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--primary)] mb-8">
            Proven Results
          </h2>
          <p className="text-xl text-[var(--on-surface-variant)] mb-8 leading-relaxed">
            Witness the transformation from a compromised structure to a
            permanent, leak-proof environment. Our multi-layer treatment ensures
            aesthetic appeal and functional longevity.
          </p>
          <ul className="space-y-4 mb-10">
            {guarantees.map((item, i) => (
              <motion.li
                key={item}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                className="flex items-center gap-4 text-[var(--primary)] font-semibold"
              >
                <span className="material-symbols-outlined text-green-600">
                  check_circle
                </span>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Before / After image grid */}
        <div className="grid grid-cols-2 gap-4">
          {beforeAfterImages.map((img, i) => (
            <motion.div
              key={img.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={i}
              className={`space-y-4 ${img.offset ? "mt-8" : ""}`}
            >
              <div
                className={`rounded-2xl overflow-hidden shadow-lg border-4 ${img.border}`}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className={`${img.labelBg} text-white text-xs font-bold uppercase tracking-widest text-center py-2`}
                >
                  {img.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
