"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Nav links ────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home",     href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
];

// ─── Mobile menu animation variants ──────────────────────────────────────────

const drawerVariants = {
  closed: { opacity: 0, x: "100%" },
  open:   {
    opacity: 1,
    x: "0%",
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const linkVariants = {
  closed: { opacity: 0, x: 30 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Hamburger icon ───────────────────────────────────────────────────────────

function Hamburger({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Toggle menu"
      className="relative w-10 h-10 flex flex-col justify-center items-center gap-[6px] z-[60]"
    >
      <motion.span
        animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3 }}
        className="block w-6 h-[2px] bg-[var(--primary)] rounded-full origin-center"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
        className="block w-6 h-[2px] bg-[var(--primary)] rounded-full"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3 }}
        className="block w-6 h-[2px] bg-[var(--primary)] rounded-full origin-center"
      />
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close drawer on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  // GSAP: scroll-aware nav style
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Entrance animation
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
      );
    }

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ── Desktop / Mobile Nav Bar ─────────────────────────────────────────── */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-white/90 backdrop-blur-xl shadow-[0_4px_24px_rgba(0,30,64,0.08)] border-b border-[var(--outline-variant)]/30"
            : "py-5 glass-nav"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="font-heading font-bold text-2xl text-[var(--primary)] tracking-tight hover:opacity-80 transition-opacity"
          >
            Seal<span className="text-[var(--tertiary-fixed-dim)]">Right</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold font-sans transition-colors duration-200 group ${
                  isActive(link.href)
                    ? "text-[var(--primary)]"
                    : "text-[var(--on-surface-variant)] hover:text-[var(--primary)]"
                }`}
              >
                {link.label}
                {/* Active underline */}
                <motion.span
                  layoutId="nav-underline"
                  className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[var(--tertiary-fixed-dim)] ${
                    isActive(link.href) ? "block" : "hidden"
                  }`}
                />
                {/* Hover bg */}
                <span className="absolute inset-0 rounded-lg bg-[var(--primary)]/0 group-hover:bg-[var(--primary)]/5 transition-colors duration-200" />
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="https://wa.me/919100000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[var(--surface-container-lowest)] transition-colors duration-200 border border-[var(--outline-variant)]/40"
            >
              <span>💬</span> WhatsApp
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="tel:+919100000000"
              className="flex items-center gap-2 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-5 py-2 rounded-lg text-sm font-bold shadow-[0_4px_12px_rgba(250,189,0,0.3)] hover:bg-yellow-400 transition-colors duration-200"
            >
              <span>📞</span> Call Now
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Hamburger open={mobileOpen} onClick={() => setMobileOpen((v) => !v)} />
          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-xs z-50 bg-white flex flex-col pt-24 pb-10 px-8 shadow-2xl md:hidden"
            >
              {/* Links */}
              <nav className="flex flex-col gap-1 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    custom={i}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold font-sans transition-colors ${
                        isActive(link.href)
                          ? "bg-[var(--primary)] text-white"
                          : "text-[var(--on-surface)] hover:bg-[var(--surface-container-low)]"
                      }`}
                    >
                      {link.label}
                      {isActive(link.href) && (
                        <span className="ml-auto text-[var(--tertiary-fixed-dim)]">●</span>
                      )}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile CTAs */}
              <div className="flex flex-col gap-3 mt-6">
                <a
                  href="https://wa.me/919100000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[var(--surface-container-low)] text-[var(--on-surface)] px-5 py-3 rounded-xl font-semibold text-sm border border-[var(--outline-variant)]/30"
                >
                  <span>💬</span> WhatsApp Us
                </a>
                <a
                  href="tel:+919100000000"
                  className="flex items-center justify-center gap-2 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-5 py-3 rounded-xl font-bold text-sm shadow-[0_4px_12px_rgba(250,189,0,0.3)]"
                >
                  <span>📞</span> Call +91 91000 00000
                </a>
              </div>

              {/* Footer note */}
              <p className="text-xs text-[var(--on-surface-variant)] text-center mt-6">
                Mon – Sat · 9AM – 7PM
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
