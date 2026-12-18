"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactBlock() {
  const [copied, setCopied] = useState(false);
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const email = "marcuszhrt@gmail.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard indisponível: o link mailto continua funcionando.
    }
  };

  return (
    <section id="contato" className="scroll-mt-20 bg-[#0B100E] px-4 py-16 sm:px-6 md:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#121A17] ring-1 ring-[#24302B] px-6 py-14 sm:px-12 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0E8F73]/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:22px_22px]"
        />

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              tone="dark"
              index="04"
              eyebrow={isEn ? "Contact" : "Contato"}
              title={
                isEn
                  ? "Need someone to make a complex product simple?"
                  : "Precisa de alguém para deixar um produto complexo simples?"
              }
              description={
                isEn
                  ? "I'm open to Mid-level Product Designer roles in product teams, B2B SaaS and management software. CLT or PJ, remote or hybrid."
                  : "Estou aberto a vagas de Product Designer Pleno em times de produto, SaaS B2B e sistemas de gestão. CLT ou PJ, remoto ou híbrido."
              }
            />
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] p-2 pl-4 ring-1 ring-inset ring-white/10">
              <span className="flex min-w-0 items-center gap-2.5 text-sm text-white">
                <Mail className="h-4 w-4 shrink-0 text-[#5EE0BF]" />
                <span className="truncate">{email}</span>
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                aria-label={isEn ? "Copy email address" : "Copiar endereço de e-mail"}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span aria-live="polite">{copied ? (isEn ? "Copied" : "Copiado") : isEn ? "Copy" : "Copiar"}</span>
              </button>
            </div>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                isEn ? "Product Designer opportunity — via portfolio" : "Oportunidade Product Designer — via portfólio"
              )}`}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5EE0BF] px-5 py-4 text-sm font-semibold text-[#0E1613] transition-colors hover:bg-[#8AF0D4]"
            >
              {isEn ? "Send an email" : "Enviar e-mail"}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "LinkedIn", href: "https://linkedin.com/in/marcusritta", external: true },
                { label: isEn ? "Resume" : "Currículo", href: "/resume" },
                { label: isEn ? "Form" : "Formulário", href: "/contact" },
              ].map((link) =>
                link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 rounded-xl px-3 py-3 text-sm text-white/80 ring-1 ring-inset ring-white/15 transition-colors hover:text-white hover:ring-white/40"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex items-center justify-center gap-1 rounded-xl px-3 py-3 text-sm text-white/80 ring-1 ring-inset ring-white/15 transition-colors hover:text-white hover:ring-white/40"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
