"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Staggered Cards Animation
    if (cardsRef.current) {
      const cards = cardsRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <section id="contact" className="py-24 px-8 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-label-md text-[var(--on-surface-variant)] mb-4 tracking-[0.1em] uppercase">Get In Touch</h2>
            <h3 className="text-heading-md text-[var(--primary)] mb-6">
              Request a Technical Assessment
            </h3>
            <p className="text-body-lg text-[var(--on-surface-variant)] leading-relaxed">
              Chennai's premier waterproofing experts are ready to protect your structure. Reach out for a technical assessment or emergency sealing services.
            </p>
          </motion.div>
        </div>

        {/* Contact Details Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-[var(--surface-container-low)] p-8 rounded-xl shadow-ambient border border-[var(--outline-variant)]/20">
            <div className="text-3xl mb-4 text-[var(--tertiary-fixed-dim)]">🏢</div>
            <h4 className="font-heading font-bold text-xl text-[var(--primary)] mb-4">Our Head Office</h4>
            <p className="text-body-lg text-[var(--on-surface-variant)] mb-4">
              No. 42, Anna Salai, Guindy Industrial Estate,<br />Chennai, Tamil Nadu 600032
            </p>
            <a href="#" className="text-sm font-semibold text-[var(--primary)] hover:underline">Get Directions ↗</a>
          </div>

          <div className="bg-[var(--surface-container-low)] p-8 rounded-xl shadow-ambient border border-[var(--outline-variant)]/20">
            <div className="text-3xl mb-4 text-[var(--tertiary-fixed-dim)]">📞</div>
            <h4 className="font-heading font-bold text-xl text-[var(--primary)] mb-4">Direct Lines</h4>
            <div className="text-body-lg text-[var(--on-surface-variant)] space-y-2">
              <p><strong>Landline:</strong> +91 44 2235 0000</p>
              <p><strong>Mobile:</strong> +91 98400 12345</p>
            </div>
          </div>

          <div className="bg-[var(--surface-container-low)] p-8 rounded-xl shadow-ambient border border-[var(--outline-variant)]/20">
            <div className="text-3xl mb-4 text-[var(--tertiary-fixed-dim)]">✉️</div>
            <h4 className="font-heading font-bold text-xl text-[var(--primary)] mb-4">Email Support</h4>
            <div className="text-body-lg text-[var(--on-surface-variant)] space-y-2">
              <p><strong>General:</strong> support@sealright.in</p>
              <p><strong>Projects:</strong> projects@sealright.in</p>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-signature-gradient p-10 md:p-16 rounded-2xl text-center text-white shadow-ambient"
        >
          <h3 className="text-heading-md mb-4">Facing active leaks?</h3>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Our rapid response team is ready to deploy immediately. We guarantee a site inspection within 4 hours for all emergency requests in Chennai.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+914422350000" 
              className="bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-8 py-4 rounded-md font-bold text-lg shadow-ambient"
            >
              📞 Immediate Call
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/919840012345" 
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white/20 transition-colors"
            >
              💬 WhatsApp Support
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
