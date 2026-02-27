import type { Metadata } from "next";
import About from "@/components/About";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GOHpainting - a family-owned painting company in Raleigh, NC. Quality workmanship, customer satisfaction, and attention to detail since day one.",
  alternates: { canonical: "https://gohpainting.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Contact />
    </>
  );
}
