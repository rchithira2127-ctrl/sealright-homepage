"use client";

import { motion } from "framer-motion";

const links = [
  {
    href: "tel:+910000000000",
    title: "Call Support",
    icon: "call",
    className: "bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)]",
  },
  {
    href: "https://wa.me/910000000000",
    title: "WhatsApp",
    icon: "chat",
    className: "text-white/80 hover:text-white",
  },
];

export default function SidebarQuickConnect() {
  return (
    <aside className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 p-2 bg-[var(--primary)] rounded-l-2xl shadow-2xl">
      {links.map((link) => (
        <motion.a
          key={link.title}
          href={link.href}
          title={link.title}
          whileHover={{ x: -4 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className={`flex items-center justify-center p-2.5 rounded-lg transition-colors ${link.className}`}
        >
          <span className="material-symbols-outlined text-xl">{link.icon}</span>
        </motion.a>
      ))}
    </aside>
  );
}
