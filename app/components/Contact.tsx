"use client";

import React from "react";
import { motion } from "framer-motion";
import FooterSection from "./Homepage/sections/FooterSection";
import WhatsappIcon from "@/app/components/ui/WhatsappIcon";

export default function Contact() {
  return (
    <div className="bg-[var(--surface)] text-[var(--on-surface)] selection:bg-[var(--tertiary-fixed-dim)] selection:text-[var(--on-tertiary-fixed)]">
      {/* Section 1: Page Header */}
      <header className="bg-white pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-[var(--primary-fixed)]/30 text-[var(--primary)] text-xs font-extrabold tracking-widest uppercase"
          >
            <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-pulse"></span>
            Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[var(--primary)] mb-8 leading-none"
          >
            Connect with <br />
            <span className="text-[var(--outline-variant)]/30">the Experts.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--on-surface-variant)] max-w-2xl font-body leading-relaxed opacity-80"
          >
            Chennai&apos;s premier waterproofing experts are ready to protect your structure. Reach out for a technical assessment or emergency sealing services.
          </motion.p>
        </div>
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-[var(--primary)]/5 rounded-full blur-3xl -z-0"></div>
      </header>

      {/* Section 2 & 3: Channels & Form (Bento Layout) */}
      <section className="pb-24 pt-8 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-10">
              {/* Office Location */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group flex items-start gap-6"
              >
                <div className="w-14 h-14 shrink-0 bg-[var(--surface-container-high)] rounded-2xl flex items-center justify-center text-[var(--primary)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                  <span className="material-symbols-outlined text-3xl">location_on</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--primary)] mb-2 uppercase tracking-wide">Our Head Office</h3>
                  <p className="text-[var(--on-surface-variant)] leading-relaxed">
                    No. 42, Anna Salai, Guindy Industrial Estate,<br />
                    Chennai, Tamil Nadu 600032
                  </p>
                  <a className="inline-flex items-center gap-2 mt-3 text-[var(--primary)] font-bold text-sm hover:underline" href="#">
                    Get Directions <span className="material-symbols-outlined text-sm">north_east</span>
                  </a>
                </div>
              </motion.div>

              {/* Phone Numbers */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group flex items-start gap-6"
              >
                <div className="w-14 h-14 shrink-0 bg-[var(--surface-container-high)] rounded-2xl flex items-center justify-center text-[var(--primary)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                  <span className="material-symbols-outlined text-3xl">headset_mic</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--primary)] mb-2 uppercase tracking-wide">Direct Lines</h3>
                  <div className="space-y-1">
                    <p className="text-[var(--on-surface-variant)]">Landline: <span className="font-semibold text-[var(--on-surface)]">+91 44 2235 0000</span></p>
                    <p className="text-[var(--on-surface-variant)]">Mobile: <span className="font-semibold text-[var(--on-surface)]">+91 98400 12345</span></p>
                  </div>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group flex items-start gap-6"
              >
                <div className="w-14 h-14 shrink-0 bg-[var(--surface-container-high)] rounded-2xl flex items-center justify-center text-[var(--primary)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                  <span className="material-symbols-outlined text-3xl">alternate_email</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--primary)] mb-2 uppercase tracking-wide">Email Support</h3>
                  <div className="space-y-1">
                    <p className="text-[var(--on-surface-variant)]">General: <span className="font-semibold text-[var(--on-surface)]">support@sealright.in</span></p>
                    <p className="text-[var(--on-surface-variant)]">Projects: <span className="font-semibold text-[var(--on-surface)]">projects@sealright.in</span></p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Trust Indicators */}
            <div className="pt-12 border-t border-[var(--outline-variant)]/30 flex gap-10 items-center grayscale opacity-60">
              <div className="text-xs font-bold tracking-widest uppercase text-[var(--outline)]">Partnered With</div>
              <div className="flex gap-6">
                <span className="font-black text-xl italic">Dr.Fixit</span>
                <span className="font-black text-xl italic">AsianPaints</span>
                <span className="font-black text-xl italic">Fosroc</span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white p-10 md:p-14 rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.04)] border border-[var(--outline-variant)]/10"
          >
            <h2 className="text-3xl font-extrabold mb-12 tracking-tight text-[var(--primary)]">Request a Technical Assessment</h2>
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]/60">Full Name</label>
                  <input className="w-full bg-transparent border-0 border-b border-[var(--outline-variant)]/50 py-3 px-0 focus:ring-0 focus:border-[var(--primary)] transition-all placeholder:text-[var(--outline)]/40" placeholder="Rahul Sharma" type="text" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]/60">Phone Number</label>
                  <input className="w-full bg-transparent border-0 border-b border-[var(--outline-variant)]/50 py-3 px-0 focus:ring-0 focus:border-[var(--primary)] transition-all placeholder:text-[var(--outline)]/40" placeholder="+91 98XXX XXXXX" type="tel" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]/60">Type of Service</label>
                <select className="w-full bg-transparent border-0 border-b border-[var(--outline-variant)]/50 py-3 px-0 focus:ring-0 focus:border-[var(--primary)] transition-all appearance-none text-[var(--on-surface-variant)] cursor-pointer">
                  <option>Terrace Waterproofing</option>
                  <option>Basement Leakage Injection</option>
                  <option>Exterior Wall Sealing</option>
                  <option>Bathroom & Wet Area Sealing</option>
                  <option>Full Structure Survey</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-[var(--primary)]/60">Tell us about the issue</label>
                <textarea className="w-full bg-transparent border-0 border-b border-[var(--outline-variant)]/50 py-3 px-0 focus:ring-0 focus:border-[var(--primary)] transition-all placeholder:text-[var(--outline)]/40 resize-none" placeholder="Minor dampness in walls..." rows={3}></textarea>
              </div>
              <button className="w-full bg-[var(--primary)] text-[var(--on-primary)] py-5 rounded-2xl font-bold text-lg hover:bg-[var(--primary-container)] transition-all shadow-xl shadow-[var(--primary)]/10 active:scale-[0.98] mt-4 flex items-center justify-center gap-3" type="submit">
                Send Request <span className="material-symbols-outlined text-xl">send</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Section 4: Map */}
      <section className="w-full h-[600px] relative bg-[var(--surface-container-low)]">
        <div className="absolute inset-0">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4612.49793541851!2d80.1303304757228!3d12.941591215534176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f598fc0522f%3A0x156ec77ecb5bf7a4!2sSRI%20SAI%20FOUNDATION!5e1!3m2!1sen!2sin!4v1777291522262!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Chennai Satellite Map"
            // className=" opacity-50 contrast-125"
          ></iframe>
        </div>
        {/* Map Overlay Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="absolute top-20 left-6 md:left-24 z-20 bg-white/95 backdrop-blur-md p-10 rounded-[2rem] shadow-2xl max-w-sm border border-[var(--outline-variant)]/10"
        >
          <div className="w-12 h-1 bg-yellow-500 rounded-full mb-6"></div>
          <h4 className="font-extrabold text-2xl text-[var(--primary)] mb-4 tracking-tight">Chennai Service Hub</h4>
          <p className="text-[var(--on-surface-variant)] leading-relaxed mb-8">Serving Greater Chennai, OMR, ECR, and all surrounding industrial zones within 100km.</p>
          <div className="flex items-center text-[var(--primary)] font-bold text-sm bg-[var(--primary-fixed)]/20 py-3 px-5 rounded-xl border border-[var(--primary)]/10">
            <span className="material-symbols-outlined text-xl mr-3">verified</span>
            24/7 Rapid Response Coverage
          </div>
        </motion.div>
      </section>

      {/* Section 5: Emergency CTA */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto bg-[var(--primary)] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="relative z-10">
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6 border border-white/20">Emergency Hotline</span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tighter">Facing active leaks?</h2>
            <p className="text-white text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed opacity-100">
              Our rapid response team is ready to deploy immediately. We guarantee a site inspection within 4 hours for all emergency requests in Chennai.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <a className="flex items-center justify-center gap-4 bg-white text-[var(--primary)] px-12 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl" href="tel:+914422350000">
                <span className="material-symbols-outlined text-2xl">call</span>
                Immediate Call
              </a>
              <a className="flex items-center justify-center gap-4 bg-[var(--tertiary-fixed-dim)] text-[var(--on-tertiary-fixed)] px-12 py-5 rounded-2xl font-bold hover:brightness-110 transition-all shadow-[0_8px_24px_rgba(250,189,0,0.35)]" href="https://wa.me/919840012345" target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="w-6 h-6" />
                WhatsApp Support
              </a>
            </div>
          </div>
        </motion.div>
      </section>
      <FooterSection />
    </div>
  );
}
