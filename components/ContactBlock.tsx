"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check, Mail, FileText, Briefcase } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactBlock() {
  const [copied, setCopied] = useState(false);
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const email = "marcuszhrt@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contato"
      className="scroll-mt-20 py-20 md:py-28 bg-white border-b border-[#D8E3DD]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Headline Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
              <span>
                {isEn
                  ? "06 // Contact & Professional Opportunities"
                  : "06 // Contato & Oportunidades Profissionais"}
              </span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111A16] leading-[1.06]">
              {isEn
                ? "Looking for a Product Designer who makes complex systems easy to use?"
                : "Procurando um Product Designer para simplificar produtos complexos?"}
            </h2>

            <p className="text-base sm:text-lg text-[#2B3933] leading-relaxed max-w-2xl">
              {isEn
                ? "I am open to Mid-Level Product Designer (Pleno) roles and B2B/ERP product teams (Remote or Hybrid). Let's talk about how I can help your team."
                : "Estou disponível para oportunidades como Product Designer Pleno em times de produto, SaaS B2B e sistemas de gestão (Remoto ou Híbrido). Me chame para conversarmos!"}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono text-[#2B3933]">
              <span className="px-3 py-1.5 bg-[#E3F3EE] text-[#0A7B64] font-semibold rounded-sm inline-flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Product Designer Pleno • CLT / PJ</span>
              </span>
              <span className="px-3 py-1.5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm">
                ERP • SaaS B2B • Discovery &amp; UX/UI
              </span>
              <span className="px-3 py-1.5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm">
                {isEn ? "Brazil • Remote / Hybrid" : "Brasil • Remoto / Híbrido"}
              </span>
            </div>
          </div>

          {/* Right Action Box Column */}
          <div className="lg:col-span-5 p-7 sm:p-8 border-2 border-[#0A7B64] bg-[#F6F9F7] rounded-sm space-y-6 shadow-[0_12px_32px_rgb(10,123,100,0.06)]">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-semibold block">
                {isEn ? "Direct Email Channel" : "Canal Direto por E-mail"}
              </span>
              <div className="flex items-center justify-between gap-2 p-3.5 bg-white border border-[#CBD8D1] rounded-sm text-xs font-mono text-[#111A16]">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-[#0A7B64] shrink-0" />
                  <span className="truncate font-medium">{email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2.5 py-1 bg-[#ECF3EF] hover:bg-[#0A7B64] text-[#111A16] hover:text-white transition-colors shrink-0 rounded-sm text-[11px] font-semibold"
                  title={isEn ? "Copy email address" : "Copiar endereço de e-mail"}
                  aria-label={isEn ? "Copy email address" : "Copiar endereço de e-mail"}
                >
                  {copied ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>{isEn ? "Copied" : "Copiado"}</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isEn ? "Copy" : "Copiar"}</span>
                    </span>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(
                  "[Oportunidade Product Designer] Contato via Portfólio | Marcus Ritta"
                )}`}
                className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-[#0A7B64] text-white font-semibold text-xs font-mono uppercase tracking-wider hover:bg-[#086350] transition-colors rounded-sm"
              >
                <span>{isEn ? "Send Direct Email" : "Enviar E-mail Direto"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <Link
                href="/contact"
                className="flex items-center justify-center gap-1.5 w-full py-3 px-4 bg-white border border-[#CBD8D1] hover:border-[#0A7B64] text-xs font-mono uppercase tracking-wider text-[#111A16] hover:text-[#0A7B64] transition-colors rounded-sm font-medium"
              >
                <span>
                  {isEn
                    ? "Open Structured Contact Form"
                    : "Abrir Formulário Estruturado"}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Links to LinkedIn & Printable Resume */}
            <div className="space-y-2 pt-4 border-t border-[#D8E3DD]">
              <span className="text-[11px] font-mono text-[#51635B] uppercase tracking-widest block">
                {isEn ? "Professional Profiles & CV" : "Perfis & Currículo"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <a
                  href="https://linkedin.com/in/marcusritta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-white border border-[#D8E3DD] hover:border-[#0A7B64] rounded-sm text-xs font-mono text-[#111A16] hover:text-[#0A7B64] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0A7B64]" />
                </a>
                <Link
                  href="/resume"
                  className="flex items-center justify-between p-3 bg-white border border-[#D8E3DD] hover:border-[#0A7B64] rounded-sm text-xs font-mono text-[#111A16] hover:text-[#0A7B64] transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#0A7B64]" />
                    <span>{isEn ? "Resume / PDF" : "Currículo / PDF"}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0A7B64]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
