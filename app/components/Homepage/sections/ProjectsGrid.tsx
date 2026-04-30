"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "../../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

interface ProjectImage {
  src: string;
  alt: string;
  className?: string;
}

const projectImages: ProjectImage[] = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU87w6n6fkyD9DCHCxen7kR_Y6rTQXL3aG45myoVQjffuhZ7erphE1n085mmCNUAoHa_MUiV0r5Q1DKSgU8gbaNpiDpFYD5Se3ZiDS57mcanUWSL2MUjN9G7-Z49pMuHxSYWtbkmggMj0Nn52zXOiuve5YsCUWRFh9gJy0m-N0JMri_6ivv1g0KFgdlkpSxW6t7jmubWM-XOLv7HzNY5ut6y2-IfvjI9yYowS1kP6FuWBjO-GqJsbpkWtOdKvklRX2DNDQSY2CLf3W",
    alt: "High-rise residential building undergoing external wall waterproofing",
    className: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHmDbpxrOUeRBmxv_UaxJPFUkEM-xFk84Cdtc92A7JKKQk9T1fe9ZcmmxpJB2bGAXJitiWWnzhb0iDmWoujytXMdb_22gkJVgiomthtCZwAazM961vlDNONzWodqJN2PICYeUvBNq4mFAmmRa8PSvLt_oKpyg1yxw-Gc1Lv8TIupCH7Z1q5crp988xh5-tYZg2px-UwJ691qU4gU5x6K6OU5WqXf3827t9aq-J6X4JblmSgBILMEnMd5t3NzOaMuGNaGx2vMSwHeZw",
    alt: "Expertly finished epoxy flooring in a large modern industrial warehouse",
    className: "row-span-2",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4M-5vSO_HLfmChXMDL--Ke2bc0L3_UxkWaRVVtxBVE3a3YXxqGDXkUoDZFfFj-BjymBKRIQd9GwWX4mHx2XEf9aA-g1PodFHb82PVUOxKcR49bpvNaNVREcFwVWklX4zHxtAyUAmJ46FDPHm8E9pVAumSA6RPYjJ8h9pBJW1Jv4TV-aEbjzQvVoo4lDZSU6aAmbNUwt1wk37Oe4E6jYzZBkWBnPCZdYTu2P-LrDR4P7B2-IuqQXlMEdhVOXJ35VrL8j8jmodGV1sz",
    alt: "Commercial roof being treated with white reflective thermal waterproofing layer",
    className: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMLaSZUTAoUL7h2FTC0jyxW2KjBiSVQD7L0oMFDbcY2qOrIsjTuWImJfhUEi_2jk4FDGoLYbSmhZWgUGIhdujfNUYnLnvxOrH3qvnFMFViw5IvBTLBOzW2fOlT5ewROU87Nv7g9lc58qFkmWNOGnFGJ9Po73l-Fah3RnyuRma8hBN_JLr5ejk0sNWzyeFxUBd-YjEk03aCgW8pJR85h6rRPjGF1DrLbwNtzA-Y5e6wCZGxaMgugG8-FHi3LrOnvDR38_pHNpVW7BiA",
    alt: "Swimming pool with premium crystalline waterproofing and mosaic tiles",
    className: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuARJ4ki4hnAJVoPycf55kd2l85zxIz8bFpwqdueWsLC3wxYwzL8ex5ozd5Mbl2Etxu9-cBWwlwK6AMPWT8Ij10V-_6dp6QQAAHxRCp28-LmxvP4JENeUPDRpz7Ttq-U6lvV7QSnzSZwdZsNLvIh2aLXVUNH2S6KpFlSovGLdUiZ9P_ZbH5zSmUsGLzb8q-cgi2Z4ze07LYgCPRgSDXPyFiGYcVnqXXOG2LATVPgFP7lSt66TuK0iZWOmB5_vkMCzNY1Fzf4hcRaRSV-",
    alt: "Renovated heritage building facade with invisible protective sealing coating",
    className: "aspect-square",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBApZEin_74QrZelfnZgD1sKSZSz5g2a5V1Ly5bIQf67L5ASNDninSzLO7xWjePPyqyOdAPzrrKR4KWcBv7W4jQIXrBX_f9rjha9YoTgIiz9vvySWJHj1J1b2LGsEg77PRK-cPRdJUhzBxFpp3WyYilFw_eQREHHyjmBNT_nI0BIbx3bySXV_KS95wxYn9KMNif_xuG30yT-DJ6EfFszrrIQoz3trSr7ADoj0_kYoPtc1E_EBKdvcZzYlShnkzjPEGgJUuyCu0-qCTv",
    alt: "Professional basement injection system installation",
    className: "aspect-square",
  },
];

export default function ProjectsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(
      Array.from(gridRef.current.children),
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="projects" className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeader
            title="Recent Projects"
            subtitle="From landmark apartments to industrial warehouses, we protect Chennai's infrastructure."
            centered={false}
            showAccent={false}
          />
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="shrink-0"
          >
            <Link
              href="/projects"
              className="inline-block bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-6 py-3 rounded-xl font-bold shadow-ambient hover:bg-yellow-400 transition-colors"
            >
              View All Projects →
            </Link>
          </motion.div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-auto"
        >
          {projectImages.map((img, i) => (
            <div
              key={i}
              className={`rounded-2xl overflow-hidden ${img.className ?? "aspect-square"}`}
            >
              <div className="relative w-full h-full min-h-[180px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
