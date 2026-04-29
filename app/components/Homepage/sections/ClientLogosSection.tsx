"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const logos = [
  {
    name: "Larsen & Toubro",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqCurxHObcI8E2VuYaxyY1gxZLZyz9baFtelrU_4evwSckd9ejj01g74QezZEfHaHQG46fpMHqsgtaVuzmdGyS4m-9z04yeDZqRxn4Md2TU-zzjXUFr0PP3ayZrZEeaU1hyRzPAZMvLH1pH8mausdMEfuN7H05l7zwQpqQXGLl_hzeE36hIhF7OOY8RW7o3l9rpt0eFqO_GxmHBwGD0wpUOiRNuksgn0mAAQPg6XlvvZl5cYS-6vkCn0U_4FrkSUaV_fXE0_eECiSE",
  },
  {
    name: "Prestige Group",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaqXcVdcJmNo7KWe9LcxCPkp_-LrohXz9VEyIjKrLUUi8h8MGEMZA2_7U2IwAL5ci0gFlxGRXZxX7MPhCnlIme0U1RWGPUoB5bQQLWvjRrCLGHUtjfkOsVA8jKqZ3iWRZmdaGB-U1pE9o2-1KcjLkg1KCrfDHvZYMGQLBM7anqRaujWGzj13HbpPqf3VrA-A09KH6TjvSPjmjEAKIlfLPWobWUPWM9pCjAV4RaP8pTLv890rtpRzOaVL32lB-hqh9CzCjQPOd8ViYw",
  },
  {
    name: "Brigade",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJx99hlSkzfHqloO7Rbkykdxh_jpczyrM6pILd-vKsE9-SZ_L9Dwye-4Hw7loi2yGOJd57V-SRzBPkwcQ3QkQwxO0v0IU9O2EwVive4HcG3wE0aw9mTYrQ5MbP56FdHTk0S8xH1abTyUuHYTuQmrMgaBhs5SDU3d-JRsBczUgq0ZJrO6u2bwhSy3srIcpvMOmCp9NB1g7N4TuClokhkYJ5n0kEKZ7Fl2-hh-hdEql1X3MTdB169C1MPDnxA50m2aqpRMr3Pt48E1TF",
  },
  {
    name: "TVS Emerald",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaiauGgHWsbROVltzvrtsZbopBs-F5BBq5VCm00CONl7mpHAbIIHQcTRafHOhgu4PI88HUvAKe6AddSY-JhkH6cmfuTlrCaeWsU2e78mIiweOJHlgmCjqQ1VyQFia5ipclJdAXWwlhpJuSYxw4y2I9bb20v58HVGHOZBQ0ujibwFtNKJwDY504UYRhvCBkupUmPR9WoTeN5XGDH7Id7BpHTs76_nYrVPuq8Bs_SlfFXST2nw4QC3RwGZmbmQo8DQcrZFStFWYXpe_I",
  },
  {
    name: "Adroit Urban",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAywEPRtRe7sROZH1Kc34gwo-FkKDEoQlvFkFyRvCbmtLHU0gtNAk4HCkeDj_XDnkcD_tUxU3pJQX2NpDCby1cySuE5pDk-i-cRV3osUxVD54-3_0UGor4c8gNr1tR21bQn2_MKZvqawa4GZ5jUq40E5n2svczm5yNCr-ZAx7ZOOQ6Ptj2Wic8_ValS3w4OMzn3OZ31vI5iKUvR2mbHM8W4O7-WXKqfpjhfujk4ZdhHI8qvDNzdRycuxcLhbblhNTIxGLto0IZoRe9L",
  },
  {
    name: "Casagrand",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcWIb2fl5Jzbai4KSdsab9bA93KYovNXd-sE13f3gfg081p8yeqWMC0FF7VafuF4hKsPDmBQqJwSGoZwD-dO0LozhJrfGwvddbvyxdbK6Og3kAfIs5gj_VUfki-ZAqE5GQYvedopraw90iObPJDk8SGq4qd0IQijxw87CRrEbr_3bIsCqD8zEzqVuE3iRvqe3QXjuvcwIYEoxCD2OHWHfEiKN4F1TEu6rVfRhaPKs1GXBvoGbGgOtgURFmYGYVJED9apKoZ_dXuR_w",
  },
];

export default function ClientLogosSection() {
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!logosRef.current) return;
    gsap.fromTo(
      Array.from(logosRef.current.children),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: logosRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="py-16 bg-[var(--surface-container-low)] grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
      <div className="container mx-auto px-6 md:px-12">
        <div
          ref={logosRef}
          className="flex flex-wrap justify-between items-center gap-12"
        >
          {logos.map((logo) => (
            <div key={logo.name} className="relative h-8 md:h-12 w-24 md:w-32">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="(max-width: 768px) 100px, 150px"
                  className="object-contain"
                />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
