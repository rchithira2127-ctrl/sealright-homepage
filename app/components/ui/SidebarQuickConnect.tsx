"use client";

import { motion } from "framer-motion";
import WhatsappIcon from "@/app/components/ui/WhatsappIcon";

export default function SidebarQuickConnect() {
  return (
    <aside className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-4 p-4 bg-[#001e40] rounded-l-4xl shadow-2xl border-l border-y border-white/10">
      {/* Call */}
      <motion.a
        href="tel:+919840000000"
        title="Call Now"
        whileHover={{ scale: 1.1, x: -2 }}
        className="w-11 h-11 flex items-center justify-center text-white hover:text-white/80 transition-colors"
      >
        <span className="material-symbols-outlined text-2xl">call</span>
      </motion.a>

      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/919840000000"
        title="WhatsApp Now"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -2 }}
        className="w-11 h-11 bg-[#fabd00] rounded-2xl flex items-center justify-center text-[#261a00] shadow-lg shadow-yellow-500/20 active:scale-95 transition-all"
      >
        <WhatsappIcon className="w-5 h-5" />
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
