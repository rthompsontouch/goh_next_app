import type { Metadata } from "next";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore our portfolio of painting projects in Raleigh, NC. Residential, commercial, interior, and exterior transformations.",
  alternates: { canonical: "https://gohpainting.com/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Projects />
      <Contact />
    </>
  );
}
