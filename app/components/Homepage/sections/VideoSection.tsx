"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionHeader from "../../ui/SectionHeader";

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="py-24 bg-[var(--surface-container-low)]">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          
          {/* LEFT - Video Player */}
          <div className="relative w-full flex justify-center md:justify-end">
            <div
              className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-[var(--primary-container)] bg-black group"
              style={{ aspectRatio: "9/16", width: "320px" }}
            >
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwNopLa8jCZGWeJtLjRh2tqOme2Q1gSRlKgEni0N6_YWOh6aoPEcnuaoJpAUkv6FtoH40Z6H2w5QNE4lFUVj_i6JN2U6b51_aYqBS1HUhqeDUBhn4RzR5O8nAvt-MCPhq1Q0IlnllITBGY882h7TZxzF43HitQ6Gdz1slqHeUHH4fT94aYA1eFBWzz7huKAW4SLxxUDDMRRKL4IzTLAsfj26UT8VIO6-ZDFNAhqE7OVa9rAZjRizgTlNQblB7z7q7VuAXoNDxeZebO"
                alt="SealRight in action"
                fill
                sizes="320px"
                className="object-cover opacity-60 group-hover:scale-105 transition duration-700"
              />

              {/* Play Button Overlay */}
              <AnimatePresence>
                {!playing && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 cursor-pointer hover:bg-white/40 transition-all transform hover:scale-110">
                      <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                    </div>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Video Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center text-[10px] font-bold text-white">SR</div>
                  <span className="text-white text-sm font-bold">@sealright_chennai</span>
                </div>
                <p className="text-white/80 text-xs line-clamp-2">Protecting the structural integrity of a 15-story residential complex in OMR.</p>
              </div>
            </div>
            {/* Decorative pulsing circle */}
            <div className="absolute -top-6 -right-6 md:-right-12 w-24 h-24 bg-[var(--tertiary-fixed-dim)] rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse"></div>
          </div>

          {/* RIGHT - Text Content */}
          <div className="max-w-xl text-center md:text-left">
            <SectionHeader
              eyebrow="REAL-WORLD IMPACT"
              title="SealRight in Action"
              subtitle="See our precision-engineered waterproofing process in real-time. Witness the meticulous application of industrial-grade coatings that make your home impenetrable to water."
              centered={false}
              showAccent={false}
            />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <span className="material-symbols-outlined text-[var(--primary)]">videocam</span>
                <span className="font-bold text-[var(--primary)]">Live Demos</span>
              </div>
              <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <span className="material-symbols-outlined text-[var(--primary)]">visibility</span>
                <span className="font-bold text-[var(--primary)]">Case Studies</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}