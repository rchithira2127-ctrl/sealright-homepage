import type { Metadata } from "next";
import Projects from "../components/Projects";

export const metadata: Metadata = {
  title: "Our Projects | SealRight Waterproofing Chennai",
  description:
    "Explore SealRight's portfolio of completed waterproofing and structural restoration projects across Chennai — terrace, basement, industrial, and facade case studies.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Projects />
    </main>
  );
}
