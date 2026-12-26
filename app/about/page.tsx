import type { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Trajetória de Marcus Ritta em ERPs corporativos, 15+ implantações B2B conduzidas na ALFA Software, abordagem de produto e Design System na prática.",
  openGraph: {
    title: "Sobre | Marcus Ritta",
    description:
      "Product Designer especializado em softwares transacionais de alta densidade, descoberta de produto e prototipação funcional.",
    images: ["/og-cover.jpg"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
