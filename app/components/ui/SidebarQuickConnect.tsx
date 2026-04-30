"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function SidebarQuickConnect() {
  return (
    <aside className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-6 p-4 bg-[#001e40] rounded-l-[2rem] shadow-2xl border-l border-y border-white/10">
      {/* Call Icon */}
      <motion.a
        href="tel:+919840000000"
        title="Call Now"
        whileHover={{ scale: 1.1, x: -2 }}
        className="text-white hover:text-white/80 transition-colors"
      >
        <span className="material-symbols-outlined text-2xl">call</span>
      </motion.a>

      {/* WhatsApp / Chat Button (Yellow) */}
      <motion.a
        href="https://wa.me/919840000000"
        title="WhatsApp Now"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -2 }}
        className="w-12 h-12 bg-[#fabd00] rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/20 active:scale-95 transition-all"
      >
        <span className="material-symbols-outlined text-[#261a00] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          sms
        </span>
      </motion.a>

      {/* Divider */}
      <div className="w-8 h-px bg-white/10" />

      {/* Help / FAQ Icon */}
      <motion.a
        href="/contact"
        title="Contact Support"
        whileHover={{ scale: 1.1, x: -2 }}
        className="text-white/60 hover:text-white transition-colors"
      >
        <span className="material-symbols-outlined text-2xl">help</span>
      </motion.a>
    </aside>
  );
}
