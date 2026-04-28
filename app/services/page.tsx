import type { Metadata } from "next";
import Services from "../components/Services";
import FooterSection from "../components/Homepage/sections/FooterSection";

export const metadata: Metadata = {
  title: "Our Services | SealRight Waterproofing Chennai",
  description:
    "Explore SealRight's comprehensive waterproofing and structural restoration services — advanced membrane systems, structural grouting, facade restoration, and industrial flooring in Chennai.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Services />
      <FooterSection />
    </main>
  );
}
