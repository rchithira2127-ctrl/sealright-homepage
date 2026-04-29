"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionHeader from "../../ui/SectionHeader";

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row items-center justify-evenly gap-12">
          
          {/* LEFT - Phone */}
          <div className="relative w-full md:w-[320px] flex justify-center md:justify-start">
            <div
              className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-[#1E3A5F] bg-black group"
              style={{ aspectRatio: "9/16", width: "280px" }}
            >
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwNopLa8jCZGWeJtLjRh2tqOme2Q1gSRlKgEni0N6_YWOh6aoPEcnuaoJpAUkv6FtoH40Z6H2w5QNE4lFUVj_i6JN2U6b51_aYqBS1HUhqeDUBhn4RzR5O8nAvt-MCPhq1Q0IlnllITBGY882h7TZxzF43HitQ6Gdz1slqHeUHH4fT94aYA1eFBWzz7huKAW4SLxxUDDMRRKL4IzTLAsfj26UT8VIO6-ZDFNAhqE7OVa9rAZjRizgTlNQblB7z7q7VuAXoNDxeZebO"
                alt="SealRight waterproofing work"
                fill
                sizes="280px"
                className="object-cover opacity-70 group-hover:scale-105 transition duration-700"
              />

              {/* Play Button */}
              <AnimatePresence>
                {!playing && (
                  <motion.button
                    key="play"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40"
                    >
                      <span className="material-symbols-outlined text-white text-4xl">
                        play_arrow
                      </span>
                    </motion.div>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                    SR
                  </div>
                  <span className="text-white text-xs font-semibold">
                    @sealright_chennai
                  </span>
                </div>
                <p className="text-white/70 text-[11px] leading-snug">
                  Protecting the structural integrity of a 15-story residential complex in OMR.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT - Text */}
          <div className="flex-1 max-w-xl text-center md:text-left">
            
            <p className="text-sm tracking-widest text-gray-500 font-semibold mb-2">
              REAL-WORLD IMPACT
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              SealRight in Action
            </h2>

            <p className="text-gray-600 leading-relaxed">
              See our precision-engineered waterproofing process in real-time.
              Witness the meticulous application of industrial-grade coatings
              that make your home impenetrable to water.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
              
              <button className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-md transition">
                <span className="material-symbols-outlined text-lg">
                  videocam
                </span>
                <span className="font-medium text-gray-700">Live Demos</span>
              </button>

              <button className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-md transition">
                <span className="material-symbols-outlined text-lg">
                  visibility
                </span>
                <span className="font-medium text-gray-700">Case Studies</span>
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}