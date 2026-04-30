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
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK37n0g105VVML9tO0BHSwGELVh1Xz6tvScU4rQ2zAxp0TLLiQenjYkQcZQk2bLbkUsQW-heG_GRlQNSmcRUQYuhsap_XfHz3GRYEwypdmFiqmt1B5jIsEryk-iirI04P_rp6yIX0YBKw7LaBF8sPLoGi1yLR9E4VIzKrptM0CGv7jr7jDVc185ThcsHiuqiZ4eP_uN82Y5kkpqdha3N2ofhhJPoBYREyNcb30601DkJv0yNGoDCtfTlwAt0cVec1B9Xq56XZj4XYf"
                  alt="Finished white waterproofed terrace"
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
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARMd1eQmF8ylabGkjlVPiLH-fJwjgbrWz99FUq37AWj1X31bKvMNwryggVvsNlVZEmWHFivH1Pggsvcz5sm79jWl2xvtCW7-u2BRYVOSQ3flO0VRe8wsTQGLemoyHOTXQv-R5ggOz2Sccp5hnLvfylAh0sWVsyhM2qHZh681Sx8EaGuTreHNyP5rGyJ_ZMgocVoMbAWQFbPWJfMvxfuJG3auiSzgjHhZ770wZP_RwtIcN23pEAKOI1ETz8Skk7nqUALPqFKf4CYJnh"
                  alt="Severely damaged concrete terrace"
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
          <a
            href="tel:+919840000000"
            className="bg-white text-[#001e40] px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 hover:shadow-2xl transition-all group"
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
