"use client";

import HeroSection from "./sections/HeroSection";
import ProblemSection from "./sections/ProblemSection";
import BeforeAfterSection from "./sections/BeforeAfterSection";
import ServicesSection from "./sections/ServicesSection";
import WhyChooseUsSection from "./sections/WhyChooseUsSection";
import VideoSection from "./sections/VideoSection";
import ProjectsGrid from "./sections/ProjectsGrid";
import ClientLogosSection from "./sections/ClientLogosSection";
import CTABanner from "./sections/CTABanner";
import FooterSection from "./sections/FooterSection";

export default function Homepage() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
      <ProblemSection />
      <BeforeAfterSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <VideoSection />
      <ProjectsGrid />
      <ClientLogosSection />
      <CTABanner />
      <FooterSection />
    </main>
  );
}
