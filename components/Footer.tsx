"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const navLinks = [
    { name: isEn ? "Projects" : "Projetos", href: "/#projetos" },
    { name: isEn ? "About" : "Sobre", href: "/#sobre" },
    { name: isEn ? "Experience" : "Experiência", href: "/#experiencia" },
    { name: isEn ? "Resume" : "Currículo", href: "/resume" },
    { name: "UX Decision Lab", href: "/decision-lab" },
    { name: isEn ? "Contact" : "Contato", href: "/#contato" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "https://linkedin.com/in/marcusritta" },
    { name: "Email", href: "mailto:marcuszhrt@gmail.com" },
  ];

  return (
    <footer className="w-full border-t border-[#D8E3DD] bg-[#F6F9F7] py-14 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Brand & Positioning */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-[#111A16] flex items-center">
                Marcus Ritta
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A7B64] inline-block ml-1.5" />
              </span>
              <span className="text-[#51635B] font-mono text-xs">|</span>
              <span className="text-xs font-mono tracking-wider text-[#0A7B64] font-semibold uppercase">
                Product Designer • Discovery &amp; Product Strategy • UX/UI • ERP &amp; SaaS B2B
              </span>
            </div>
            <p className="text-xs text-[#51635B] font-mono">
              {isEn
                ? "Designing clear interfaces for ERP, B2B SaaS, and business software."
                : "Design de interfaces claras para ERP, SaaS B2B e sistemas de gestão."}
            </p>
          </div>

          {/* Internal Navigation */}
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label={isEn ? "Footer navigation" : "Navegação do rodapé"}
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-mono uppercase tracking-wider text-[#2B3933] hover:text-[#0A7B64] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#111A16] hover:text-[#0A7B64] font-medium transition-colors"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0A7B64] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#D8E3DD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-[#51635B]">
          <span>
            © {currentYear} Marcus Ritta.{" "}
            {isEn ? "All rights reserved." : "Todos os direitos reservados."}
          </span>
          <span>{isEn ? "Brazil • Remote / Hybrid" : "Brasil • Remoto / Híbrido"}</span>
        </div>
      </div>
    </footer>
  );
}
