"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import FooterSection from "./Homepage/sections/FooterSection";

export const HeroSection = () => (
  <section className="relative pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#001e40]/5 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
    <div className="relative z-10 max-w-4xl">
      <div className="inline-flex items-center gap-2 mb-6">
        <div className="h-px w-8 bg-[#fabd00]" />
        <span className="text-xs font-black tracking-[0.3em] text-[#43474f] uppercase">OUR PORTFOLIO</span>
      </div>
      <h1 className="text-6xl md:text-8xl font-extrabold text-[#001e40] tracking-tighter leading-[0.9] mb-10">
        Crafting <br /><span className="text-[#fabd00]">Impermeable</span> Spaces
      </h1>
      <p className="text-xl md:text-2xl text-[#43474f] max-w-2xl leading-relaxed font-light">
        Witness the evolution from structural vulnerability to absolute protection. We don&apos;t just seal; we redefine architectural durability across Chennai&apos;s skyline.
      </p>
    </div>
  </section>
);

export const BeforeAfterSection = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const getPercent = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const startDrag = () => {
    const onMove = (e: MouseEvent) => getPercent(e.clientX);
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const startTouchDrag = () => {
    const onMove = (e: TouchEvent) => getPercent(e.touches[0].clientX);
    const onEnd = () => {
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    };
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-3/5">
            <div
              ref={containerRef}
              className="relative rounded-[2rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] aspect-[16/10] cursor-ew-resize select-none group"
              onMouseDown={(e) => { getPercent(e.clientX); startDrag(); }}
              onTouchStart={(e) => { getPercent(e.touches[0].clientX); startTouchDrag(); }}
            >
              {/* After image (base layer) */}
              <div className="absolute inset-0">
                <Image
                  src="https://res.cloudinary.com/deaafsb0j/image/upload/f_auto,q_auto,w_1200/v1778321178/seal-right/IMG-20200913-WA0071_te2x6e.jpg"
                  alt="Terrace after SealRight waterproofing treatment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {/* Before image (clipped to left of slider) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src="https://res.cloudinary.com/deaafsb0j/image/upload/f_auto,q_auto,w_1200/v1778321178/seal-right/IMG-20200913-WA0069_wckilk.jpg"
                  alt="Terrace before waterproofing with visible damage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {/* Slider handle */}
              <div
                className="absolute inset-y-0 w-[2px] bg-white/50 backdrop-blur-md flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[#001e40] text-3xl font-bold">unfold_more_double</span>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 md:top-8 left-4 md:left-8 bg-black/40 backdrop-blur-md text-white px-3 py-1.5 md:px-5 md:py-2 rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase border border-white/20 pointer-events-none">
                PRE-INTERVENTION
              </div>
              <div className="absolute top-4 md:top-8 right-4 md:right-8 bg-[#001e40]/60 backdrop-blur-md text-white px-3 py-1.5 md:px-5 md:py-2 rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase border border-white/20 pointer-events-none">
                POST-INTERVENTION
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/5 space-y-10">
            <div>
              <h2 className="text-4xl font-extrabold text-[#001e40] tracking-tight mb-6 leading-tight">
                The OMR Estate <br />Resurrection
              </h2>
              <p className="text-[#43474f] text-lg leading-relaxed mb-8 font-medium">
                A showcase of technical excellence. This 4,500 sq.ft terrace was compromised by severe slab leakage. Our multi-stage SealRight system engineered a permanent, heat-reflective barrier.
              </p>
            </div>
            <ul className="space-y-6">
              {[
                { title: "Absolute Sealing", desc: "Hydrostatic pressure resistant membrane." },
                { title: "Thermal Shield", desc: "SRI > 105 top-coat reducing indoor temperature." },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <div className="mt-1 bg-[#fabd00] rounded-full p-1.5 shadow-md flex-shrink-0">
                    <span className="material-symbols-outlined text-[#261a00] text-sm block" style={{ fontVariationSettings: "'wght' 700" }}>done</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#001e40]">{item.title}</h4>
                    <p className="text-sm text-[#43474f]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

type FilterKey = "all" | "waterproofing" | "flooring";

const galleryItems = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5Ri3CiKkbyscZhMnRCTUfe9vUHKS3a0sPxi4kDzN93zvyxowBMFOxOI7mZWWIkjKvPZif_5s_BfBIzabhs2fV9qkartQi66gEBczm1HNJirCyk2kOG3sMxE9nVBdj1fH9XtVLw0ByALNSR2vQ4IEpoWFJXUBQ5alcp8QfFOi61RJ3VNBIjIJA12GYV_4LBeiwewcICd_Wj1m5kn6fuWlJUpxuP8qnWPa-74pHmbHxaAtWHvOUSmGj0GmqNAv3qj63YT7KSa1SjzCA",
    alt: "Professional industrial basement waterproofing",
    aspect: "aspect-video md:aspect-[4/5]",
    category: "Basement Injection",
    filter: "waterproofing" as FilterKey,
    title: "Deep Foundation\nStructural Reinforcement",
    large: true,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwTrbPQZG1MpcVem3-Mv-JWdHvbIOKIRR-Z0cpw1hjOSFJHvszLDQyGgWTUZ8fC_FfRxiOoLFtwU4L70lfVS4VMXywkuWSYZWw-pCbi-ENRd4A-t_S18DwvX_WImQZs_wC1ewSI_0eDgyBVDjMJXRk7cLBBAmBhMpRETd2xqeSzkoV59JJTsaQfnFVv9XMQ0BMrSDVs-DGGQfpeHSZv-39X8F_Cg814bMbAfRDT7DEysU90QRuoGSwfMc8reY2l3NHuq--OgZDvglR",
    alt: "Glossy grey epoxy flooring",
    aspect: "aspect-square",
    category: "Industrial Epoxy",
    filter: "flooring" as FilterKey,
    title: "Pharma Cleanroom Floor",
    large: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzusE3b62BQiP5dAu4ng9rHiEcnAzXiPsGo8ffBeVFrsQy7Ko46P-YIlrIHqoohZX6zSLN6B4dXQXdBI7tKbMbOo4b2ETc4104I_qs_S7Ub6_uYVLbvxovR4vGaNi0FmxhwfMscdMSpRGz7tKmZjhgicl6NSHuHuPAPEBJ9VEFIK8yoBqKon6XRFFYLiUBY0qp591RkZUvPVvplabYN0-WAm0xWNY9ShUOL2ukCIQZRN8HLkXRaso4dGJlI96xQ8IOsi8t5V5Savua",
    alt: "Rooftop pool waterproofing",
    aspect: "aspect-square",
    category: "Hydraulic Sealing",
    filter: "waterproofing" as FilterKey,
    title: "Infinity Pool Protection",
    large: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAkdcueOhi29njbvELl4FkiZ_UjcoU2IOav20glOppSVPulFO54CzisxKhPnrfDJxt66M_Hfr9knN0gX2QaMhhsqKTTFQQomaebAKbc1RK2HJE3FWMV3LJrDIlDzw69qZCVA0egR3wrSsvBOjHKvf92adu6fVMAaNlNuAZtlzHW1e9ArgGjTaRnOs4DCKmJx-h3OSInWi-ktTa1aMHN0hbfSHEz8z6oyvuMEAIdUPQ854PuDDAOrwtQ5CtupVWS2zCqg20t8ETafpk",
    alt: "Apartment exterior waterproofing",
    aspect: "aspect-video md:aspect-[4/5]",
    category: "Façade Protection",
    filter: "waterproofing" as FilterKey,
    title: "High-Rise Residential\nVertical Sealing",
    large: true,
  },
];

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Works" },
  { key: "waterproofing", label: "Waterproofing" },
  { key: "flooring", label: "Flooring" },
];

export const GallerySection = () => {
  const [active, setActive] = useState<FilterKey>("all");

  const visible = galleryItems.filter(
    (item) => active === "all" || item.filter === active
  );

  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-[#fabd00]" />
            <span className="text-xs font-black tracking-[0.3em] text-[#43474f] uppercase">PROJECT CATEGORIES</span>
          </div>
          <h2 className="text-5xl font-extrabold text-[#001e40] tracking-tighter">Technical Precision in Detail</h2>
        </div>
        <div className="flex flex-wrap gap-2 p-1.5 bg-[#edeeef] rounded-full">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                active === f.key
                  ? "bg-[#001e40] text-white shadow-xl shadow-[#001e40]/20"
                  : "text-[#43474f] hover:bg-[#e7e8e9]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="columns-1 md:columns-2 gap-6">
          {visible.map((item) => (
            <motion.div
              key={item.title}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="break-inside-avoid mb-6 group relative overflow-hidden rounded-[2.5rem] bg-[#e7e8e9]"
            >
              <div className={`relative overflow-hidden ${item.aspect}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-[#001e40]/90 via-[#001e40]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-[#fabd00] text-xs font-black tracking-widest mb-3 uppercase">{item.category}</span>
                <h3 className={`text-white font-bold tracking-tight ${item.large ? "text-3xl" : "text-2xl"}`}>
                  {item.title.split("\n").map((line, i) => (
                    <React.Fragment key={i}>{line}{i < item.title.split("\n").length - 1 && <br />}</React.Fragment>
                  ))}
                </h3>
                {item.large && (
                  <button className="mt-6 flex items-center gap-2 text-white font-bold text-sm w-fit">
                    View Project <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </section>
  );
};

export const CTASection = () => (
  <section className="px-6 md:px-12 pb-24">
    <div className="max-w-7xl mx-auto bg-[#001e40] text-white relative overflow-hidden rounded-[3rem] py-24 px-6 md:px-12">
      <div className="absolute -bottom-64 -left-64 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#fabd00]/10 rounded-full blur-[80px] -mr-48 -mt-48 pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-10 leading-[1.1]">
          Stop the damage <br />
          <span className="text-[#fabd00] italic">before</span> it starts.
        </h2>
        <p className="text-xl md:text-2xl text-[#d5e3ff] mb-16 max-w-2xl mx-auto font-light opacity-90">
          Structural leaks are progressive. Protect your investment with Chennai&apos;s most trusted sealing specialists.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
         <a className="flex items-center justify-center gap-4 bg-white text-[var(--primary)] px-12 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl" href="tel:+914422350000">
                <span className="material-symbols-outlined text-2xl">call</span>
                Immediate Call
              </a>
              <a className="flex items-center justify-center gap-4 bg-yellow-400 text-[var(--primary)] px-12 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl" href="https://wa.me/919840012345">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                WhatsApp Support
              </a>
        </div>
      </div>
    </div>
  </section>
);

export default function Projects() {
  return (
    <div className="bg-[#f8f9fa] text-[#191c1d] selection:bg-[#fabd00] selection:text-[#261a00] min-h-screen">
      <main>
        <HeroSection />
        <BeforeAfterSection />
        <GallerySection />
        <CTASection />
      </main>
      <FooterSection />
    </div>
  );
}
