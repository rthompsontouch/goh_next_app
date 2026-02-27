import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact GOHpainting for a free quote on painting services in Raleigh, NC. Call (919) 555-0123 or fill out our contact form.",
  alternates: { canonical: "https://gohpainting.com/contact" },
};

export default function ContactPage() {
  return <Contact />;
}
