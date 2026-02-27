import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "GOHpainting offers residential, commercial, interior, and exterior painting services in Raleigh, NC. Quality guaranteed.",
  alternates: { canonical: "https://gohpainting.com/services" },
};

export default function ServicesPage() {
  return <Services />;
}
