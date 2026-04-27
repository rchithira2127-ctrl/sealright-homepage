"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const quickLinks = [
  { label: "Terrace Waterproofing", href: "/services#waterproofing" },
  { label: "Basement Injection", href: "/services#grouting" },
  { label: "Wall Sealing", href: "/services" },
  { label: "Projects Portfolio", href: "/projects" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const contactActions = [
  {
    href: "tel:+910000000000",
    label: "📞 Call",
    className:
      "bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] hover:bg-yellow-400",
  },
  {
    href: "https://wa.me/910000000000",
    label: "💬 Chat",
    className: "bg-white/10 text-white hover:bg-white/20",
    external: true,
  },
];

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");
  const className =
    "text-white/70 hover:text-white hover:underline decoration-[var(--tertiary-fixed-dim)] decoration-2 underline-offset-4 transition-all text-sm";
  return isExternal ? (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function FooterSection() {
  return (
    <footer className="bg-[var(--primary)] text-white py-16 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand column */}
        <div className="md:col-span-1">
          <Link
            href="/"
            className="font-heading font-bold text-2xl mb-6 block tracking-tight"
          >
            Seal<span className="text-[var(--tertiary-fixed-dim)]">Right</span>
          </Link>
          <p className="text-white/70 text-sm leading-relaxed mb-6">
            Professional waterproofing and structural restoration experts in
            Chennai. Committed to protecting your home from water damage since 1999.
          </p>
          <div className="flex gap-3">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
              <span className="material-symbols-outlined text-sm">
                social_leaderboard
              </span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
              <span className="material-symbols-outlined text-sm">star</span>
            </motion.a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-heading font-bold mb-6">Support</h4>
          <ul className="space-y-3">
            {supportLinks.map((l) => (
              <li key={l.label}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Office */}
        <div>
          <h4 className="font-heading font-bold mb-6">Office</h4>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            123, Anna Salai, Chennai,
            <br />
            Tamil Nadu 600002
          </p>
          <p className="text-white/70 text-sm leading-relaxed mb-6">
            Mon – Sat: 9:00 AM – 7:00 PM
            <br />
            Sunday: Closed
          </p>
          <div className="flex gap-3">
            {contactActions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                target={a.external ? "_blank" : undefined}
                rel={a.external ? "noopener noreferrer" : undefined}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${a.className}`}
              >
                {a.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
        <span>© 2024 SealRight Waterproofing Chennai. All Rights Reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
