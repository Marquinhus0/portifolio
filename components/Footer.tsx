"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const navLinks = [
    { name: isEn ? "Projects" : "Projetos", href: "/work" },
    { name: isEn ? "About" : "Sobre", href: "/about" },
    { name: isEn ? "Experience" : "Experiência", href: "/about#experiencia" },
    { name: isEn ? "Resume" : "Currículo", href: "/resume" },
    { name: "Decision Lab", href: "/decision-lab" },
    { name: isEn ? "Contact" : "Contato", href: "/contact" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "https://linkedin.com/in/marcusritta" },
    { name: isEn ? "Email" : "E-mail", href: "mailto:marcuszhrt@gmail.com" },
  ];

  const linkClass =
    "inline-flex items-center gap-1 py-1.5 text-sm text-[#BCC8C2] transition-colors hover:text-[#3DDBB0]";

  return (
    <footer className="w-full border-t border-[#24302B] bg-[#0B100E] py-14">
      <div className="mx-auto max-w-7xl space-y-10 px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-2 md:col-span-6">
            <p className="text-base font-semibold tracking-tight text-[#F2F5F3]">
              Marcus Ritta
              <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#0E8F73]" aria-hidden />
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#8C9C95]">
              {isEn
                ? "Product Designer. Clear interfaces for ERP, B2B SaaS and business software."
                : "Product Designer. Interfaces claras para ERP, SaaS B2B e sistemas de gestão."}
            </p>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-8 md:col-span-4"
            aria-label={isEn ? "Footer navigation" : "Navegação do rodapé"}
          >
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start md:col-span-2">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={linkClass}
              >
                {link.name}
                <ArrowUpRight className="h-3.5 w-3.5 text-[#3DDBB0]" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#24302B] pt-6 text-xs text-[#8C9C95] sm:flex-row">
          <span>
            © {currentYear} Marcus Ritta. {isEn ? "All rights reserved." : "Todos os direitos reservados."}
          </span>
          <span>{isEn ? "Brazil · Remote or hybrid" : "Brasil · Remoto ou híbrido"}</span>
        </div>
      </div>
    </footer>
  );
}
