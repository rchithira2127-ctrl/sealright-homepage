"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "../../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

interface ProblemCard {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const problems: ProblemCard[] = [
  {
    title: "Wall Dampness",
    description:
      "Bubbling paint and unsightly patches are signs of deep structural moisture that can lead to health issues.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB86U81aF4zbXTeK7xsolmRm8LwuxelmBTuycMYuklGowpUXP4mIL1celoxReCGeubBiisbmqe5NxsSc-1gVByR9ADMV-NreeTp9082sn_RPRDIndGRH4ZUKp3gsZJrzDAhZ6S_6DcCCOaYe5XtqgZMvVzCNNDWwvGMS1cNDvy4sSydKx4oykcL3wTqnC4E0itJpUw91npdOJ0VqAdGuunr_BN1UxIr2AiQBXNUBFlnubuQBqM2K1YTAZCbjYSflgQnGe7nKnlSheEB",
    imageAlt: "Inner wall dampness with bubbling paint and fungal growth",
  },
  {
    title: "Terrace Leakage",
    description:
      "Cracks in roof slabs allow monsoon rains to seep into your living space, weakening the entire structure.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA7kCAlmbuP1foQVjfGAJyPd4rf7XhlktrSKJ47S-slR5S4B7_XVoQFiZbkbxOJgD-ZUZ3CkUG9lmL04vQpb-a0yV6pTkyL-niIgGy-vVOD__VFrHYj7XPRSBviUa5di16tvNcvl7XSxPLyP5ybUKG07NwSzIoxlAIJ_LWm08LSI5U1yXr6aNGld2I0KNVHRduc9lVfHYm6ymutMmEHHOKyi-eZcZCnwLe4Pn-RROlF9GlL2FNcZltrnlxRrSg69MlM0w3KYda0U-RT",
    imageAlt: "Cracked concrete terrace with standing water and moss growth",
  },
  {
    title: "Ceiling Seepage",
    description:
      "Persistent dripping from the floor above can damage expensive electrical fittings and false ceilings.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ-JuGWsgPXjt2TtWw1H2eS2sbIuuqVsdbYlA4OY66aLjtCc2NSyZ1a7YU3OodsubTNeDCrMFhBU8ECOebGhXS5nWeeY3zOBl0hieaJ3E_qzn4xRcMRlJyOEOn7JEMUWiLIAvFmsXxRcGWx3WffT_gm1AxVb7iU_4ikJMd1a8RY2eNoFGWXFJqoOfZVFHbBZdVKwbW3M_yKeCB3S9kCJ6a3HtE_17-8-nLJtRm6zSacLOZ9bPDbcjAUdOBeF-MUvsHLjVXdNw4JrO1",
    imageAlt: "Ceiling corners with water seepage marks and crumbling plaster",
  },
];

function ProblemCard({ card }: { card: ProblemCard }) {
  return (
    <div className="bg-[var(--surface-container-lowest)] p-4 rounded-2xl group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      <div className="h-64 overflow-hidden rounded-xl mb-6 relative">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      <div className="px-4 pb-4">
        <h3 className="text-2xl font-bold text-[var(--primary)] mb-3">
          {card.title}
        </h3>
        <p className="text-[var(--on-surface-variant)] leading-relaxed">
          {card.description}
        </p>
      </div>
    </div>
  );
}

export default function ProblemSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    gsap.fromTo(
      Array.from(cardsRef.current.children),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 78%",
          once: true,
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeader
          title="Don't Let Leaks Damage Your Home"
          subtitle="Early diagnosis prevents structural damage worth lakhs. Identify your problem below."
        />
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((card) => (
            <ProblemCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
