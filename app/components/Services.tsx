"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image parallax
      gsap.to(".hero-bg-image", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Spotlight image reveal
      gsap.from(".spotlight-image", {
        scale: 1.1,
        opacity: 0.8,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".spotlight-section",
          start: "top 80%",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-background selection:bg-tertiary-fixed-dim selection:text-on-tertiary-fixed">
      
      {/* ─── Hero Section ─── */}
      <header className="relative overflow-hidden bg-primary py-32 md:py-48 min-h-[70vh] flex items-center hero-section">
        <div className="absolute inset-0">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf6UIrI1U4TJrqv-h5Qi3hJhDfCuglKN28pDV-B1BglQ0zmaVx4boiyzzJ0X7j24-qzCNAjf-ArvMaFnVXACPKlRsxZpopWDoBiWE2cCI2v0z_nivq6KNQ9hlto73kAokujA9V3uD-5laCEl3femAbQgiQMyiMqBFYGlLx1aFGE34Ky3zhIx1nk76At_PlKjFuJhCERyDHP3IZ70QKrGnn8-1HcV_g7lzqxvYfopsud8UDcf4WgaZHXwc2N2eeg1qODZu5vplKeQ89"
            alt="Hero Background"
            fill
            sizes="100vw"
            className="object-cover opacity-30 mix-blend-overlay hero-bg-image"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-transparent to-primary"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-yellow-500/10 text-yellow-500 text-[10px] font-bold tracking-[0.3em] mb-6 uppercase px-3 py-1 rounded-full border border-yellow-500/20 inline-block"
            >
              OUR EXPERTISE
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-extrabold text-white tracking-tighter mb-8 leading-[1]"
            >
              Comprehensive <br/><span className="text-yellow-500">Protection.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-blue-100/70 max-w-2xl font-normal leading-relaxed"
            >
              SealRight delivers high-performance waterproofing systems designed for Chennai&apos;s demanding climate. From precision structural repairs to advanced membrane technology, we shield your investment with architectural rigor.
            </motion.p>
          </div>
        </div>
      </header>

      {/* ─── Interactive Service Grid ─── */}
      <section className="bg-surface-container-low py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            
            {/* Service Card 1 */}
            <motion.div {...fadeInUp} className="group">
              <div className="relative overflow-hidden rounded-3xl bg-white aspect-[4/3] mb-8 transition-all duration-500 hover:shadow-premium border border-white">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2SVNsj5-24F6eskeJDrp2DX4FddMCGTSxACQC8TnO2HJ_qw5-oTS48iiT7ohAEj3c4GDSFPw68UVS9jSAxzHj7Bjt2ysSEh7fqQTsZqVCdkq5BalAH6ZzoIO14VdyZ3P6vlzMrEVPUKDAjJLizO4i0oz50swElClP1lxYFzmHhlYcG4CcDZhoG2BEZjT3kLxZpGLds68hgL1hYSuYtpSRAP2rli3rXm2HXdGJAwOCenBUdbLQx4DzdpDWbzq_Mik86jlVwm489_IA"
                  alt="Advanced Waterproofing"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <div className="bg-tertiary-fixed-dim text-on-tertiary-fixed p-4 rounded-2xl inline-flex items-center mb-4 shadow-lg">
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>water_drop</span>
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-extrabold text-primary mb-4 tracking-tight">Advanced Waterproofing</h3>
              <p className="text-on-surface-variant mb-6 leading-relaxed text-lg">Multi-layer crystalline and liquid-applied membrane systems specifically engineered for podiums, terrace gardens, and below-grade structures.</p>
              <a className="inline-flex items-center font-bold text-primary group-hover:gap-3 transition-all cursor-pointer" href="#">
                View Technical Systems 
                <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
              </a>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div {...fadeInUp} className="group md:mt-24">
              <div className="relative overflow-hidden rounded-3xl bg-white aspect-[4/3] mb-8 transition-all duration-500 hover:shadow-premium border border-white">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0HXXabvq4fz5yFi_fwFd9XMbafmPQuvVRk5ennMcRZIEM0k91G0nXWehw7eXeBy-jPjovSrmOF2OLWdnLGjsQSdeQ7QT22-eGXyCjLQmNlNXw_TWMMLgqBfhpj2jCTovhL0c5lk--1GkKQxiN_EjogK_dI-DquJmdTufffIRBdjq5-_Z6DuLHxJBpgjAoeWaGbCpcrY4B1VM2w9C6N94zIECUPfkmBKnVF4ODlfzBwySnRkU8BNAPmmXPknLR5ig5NxbL2HlWjZq2"
                  alt="Structural Rehabilitation"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <div className="bg-tertiary-fixed-dim text-on-tertiary-fixed p-4 rounded-2xl inline-flex items-center mb-4 shadow-lg">
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>architecture</span>
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-extrabold text-primary mb-4 tracking-tight">Structural Rehabilitation</h3>
              <p className="text-on-surface-variant mb-6 leading-relaxed text-lg">Restoring the integrity of aging structures through fiber-reinforced polymer (FRP) wrapping, micro-concreting, and pressure grouting.</p>
              <a className="inline-flex items-center font-bold text-primary group-hover:gap-3 transition-all cursor-pointer" href="#">
                View Technical Systems 
                <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── Advanced Technology Spotlight ─── */}
      <section className="py-32 px-8 overflow-hidden spotlight-section">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-fixed opacity-10 rounded-full blur-3xl"></div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative bg-surface-container rounded-[2.5rem] p-4 md:p-8 overflow-hidden"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRXqN3_6czwjzWfy9PA2EM66L-J5JxymVRfcNPvQr8MAC8kuxKGz51avmqPF-T_rYBiVt0TdA1-AEBbwa0gdxHV-11jiv6mQl3CU0jjT71ubbKYEwO-ok-nud59047Scggu5-bzIuEgGZpRlUdka_FBYE6dxzAi7S7quysQENXSc7tFYKFsldqUeF-fVu_io0u1B4zRKKNtiHv6PVxmxoXECz7MVFDO-nCPklEChkNH-jv1PyDd0qXhuDXp5xRSYzf3vJmMMw10RL5"
                    alt="Technology Spotlight"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover spotlight-image"
                  />
                </div>
              </motion.div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="uppercase text-xs font-bold tracking-[0.2em] text-on-surface-variant block mb-4">Technology Spotlight</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tighter mb-8">Advanced Membrane Systems</h2>
              <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">We utilize cold-applied, fast-curing polyurethane and hybrid systems that create a seamless, monolithic layer over complex geometries.</p>
              <ul className="space-y-6 mb-10">
                {[
                  "900% Elongation capability to absorb structural movement.",
                  "UV Stable and trafficable surface finishing.",
                  "Root-barrier integrated for landscape environments."
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <span className="material-symbols-outlined text-yellow-500 mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="text-on-surface font-semibold">{item}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-on-primary px-8 py-4 rounded-2xl font-bold shadow-lg inline-flex items-center gap-3"
              >
                Download Specifications
                <span className="material-symbols-outlined">download</span>
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Process/Audit Section ─── */}
      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="bg-primary rounded-[3rem] overflow-hidden flex flex-col md:flex-row relative shadow-premium">
            <div className="p-12 md:p-20 md:w-3/5 z-10">
              <span className="uppercase text-xs font-bold tracking-[0.2em] text-primary-fixed-dim block mb-4">Our Methodology</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter mb-8 leading-tight">The SealRight Audit</h2>
              <p className="text-blue-100/70 text-lg mb-12 leading-relaxed font-medium">
                Every project begins with a forensic level inspection. We don&apos;t just treat the leak; we diagnose the thermal and structural root causes to ensure a permanent solution.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="flex flex-col gap-3">
                  <span className="text-yellow-500 text-4xl font-black">01.</span>
                  <h4 className="text-white text-xl font-bold">Thermal Imaging</h4>
                  <p className="text-blue-100/60 text-sm leading-relaxed">Non-invasive moisture detection using high-precision FLIR technology.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-yellow-500 text-4xl font-black">02.</span>
                  <h4 className="text-white text-xl font-bold">Stress Analysis</h4>
                  <p className="text-blue-100/60 text-sm leading-relaxed">Evaluating dynamic point loads and complex structural expansion joints.</p>
                </div>
              </div>
            </div>
            <div className="md:w-2/5 min-h-[400px] relative">
              <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm z-10"></div>
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeaEVT3danXdp6dGeH9WtPHGaZJ4hccnUl97MEWwBROeij1SX6d22fy60wzGUu7dpcH8mO890oxYxDqoUQ1dx_cg0twh8UYbIxX73_YNq-o9R6xKbp_X3hjs-4eDi7rh1BvUpkyiTGdC9kFeZNz-LPSCqc2IpJECqCfUcCjBwYQ_vdgFLz2rqWEAhA2KN9n6ZfyLB7KQaD1BADEMGkuhJSWyTxHIjjrPQm49TSXtbaaM5ZHDGxOeCKuRQrGo6e1pBgAnP3dpANwhzq"
                alt="Process Inspection"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent z-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] p-16 text-center relative overflow-hidden border border-white/10">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
          <motion.div {...fadeInUp} className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter">Don&apos;t Wait for the Monsoon</h2>
            <p className="text-blue-100/70 max-w-xl mx-auto mb-12 text-xl font-medium leading-relaxed">Secure your property now with a professional structural audit and architectural-grade waterproofing solutions.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a 
                href="tel:+919840000000"
                className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 hover:shadow-2xl transition-all group"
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
          </motion.div>
        </div>
      </section>

    </div>
  );
}
