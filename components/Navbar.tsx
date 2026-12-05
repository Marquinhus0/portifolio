"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Globe, Search, FlaskConical } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const isEn = locale === "en";

  const navLinks = [
    { name: isEn ? "Projects" : "Projetos", href: "/#projetos", matchPath: "/work" },
    { name: isEn ? "About" : "Sobre", href: "/#sobre", matchPath: "/about" },
    { name: isEn ? "Experience" : "Experiência", href: "/#experiencia", matchPath: "/#experiencia" },
    { name: isEn ? "Resume" : "Currículo", href: "/resume", matchPath: "/resume" },
    { name: isEn ? "Contact" : "Contato", href: "/#contato", matchPath: "/contact" },
  ];

  const isActive = (matchPath: string) => {
    if (matchPath.startsWith("/#")) return false;
    if (pathname.startsWith(matchPath)) return true;
    return false;
  };

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#D8E3DD] bg-[#F6F9F7]/95 backdrop-blur-md transition-all duration-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Personal Brand */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none"
          aria-label={isEn ? "Marcus Ritta | Home" : "Marcus Ritta | Início"}
        >
          <span className="text-sm sm:text-base font-semibold tracking-tight text-[#111A16] group-hover:text-[#0A7B64] transition-colors flex items-center whitespace-nowrap">
            Marcus Ritta
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A7B64] inline-block ml-1.5 shrink-0" />
          </span>
          <span className="hidden lg:inline-block text-xs font-mono tracking-wider text-[#51635B] uppercase whitespace-nowrap">
            / Product Designer
          </span>
        </Link>

        {/* Center: Primary Navigation (Projetos, Sobre, Experiência, Currículo, Contato) */}
        <nav
          className="hidden md:flex items-center space-x-1"
          aria-label={isEn ? "Main navigation" : "Navegação principal"}
        >
          {navLinks.map((link) => {
            const active = isActive(link.matchPath);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-1.5 text-sm tracking-tight transition-colors duration-150 rounded-md ${
                  active
                    ? "text-[#0A7B64] font-semibold bg-[#E3F3EE]/70"
                    : "text-[#2B3933] hover:text-[#0A7B64] hover:bg-[#ECF3EF]/80"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Decision Lab shortcut, Command Center (⌘K), & PT/EN Selector */}
        <div className="hidden md:flex items-center space-x-2.5 shrink-0">
          <Link
            href="/decision-lab"
            aria-current={pathname.startsWith("/decision-lab") ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-[11px] font-mono transition-colors ${
              pathname.startsWith("/decision-lab")
                ? "border-[#0A7B64] bg-[#E3F3EE] text-[#0A7B64] font-semibold"
                : "border-[#D8E3DD] bg-white hover:border-[#0A7B64] text-[#2B3933] hover:text-[#0A7B64]"
            }`}
          >
            <FlaskConical className="w-3 h-3 text-[#0A7B64]" />
            <span>Decision Lab</span>
          </Link>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-center"))}
            aria-label={
              isEn
                ? "Open Product Command Center (Ctrl+K)"
                : "Abrir Central de Comando de Produto (Ctrl+K)"
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#D8E3DD] bg-white hover:border-[#0A7B64] text-[11px] font-mono text-[#2B3933] hover:text-[#0A7B64] transition-colors"
          >
            <Search className="w-3 h-3 text-[#0A7B64]" />
            <kbd className="text-[10px] text-[#51635B]">⌘K</kbd>
          </button>

          {/* PT/EN Selector */}
          <div
            className="inline-flex items-center rounded-sm border border-[#D8E3DD] bg-white p-0.5 text-[11px] font-mono"
            role="group"
            aria-label="Idioma / Language"
          >
            <Globe className="w-3 h-3 text-[#51635B] mx-1.5" />
            <button
              type="button"
              onClick={() => setLocale("pt")}
              aria-pressed={locale === "pt"}
              className={`px-2 py-0.5 rounded-sm transition-colors ${
                locale === "pt"
                  ? "bg-[#0A7B64] text-white font-semibold"
                  : "text-[#51635B] hover:text-[#111A16]"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`px-2 py-0.5 rounded-sm transition-colors ${
                locale === "en"
                  ? "bg-[#0A7B64] text-white font-semibold"
                  : "text-[#51635B] hover:text-[#111A16]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center rounded-sm border border-[#D8E3DD] bg-white p-0.5 text-[10px] font-mono"
            role="group"
            aria-label="Idioma / Language"
          >
            <button
              type="button"
              onClick={() => setLocale("pt")}
              aria-pressed={locale === "pt"}
              className={`px-1.5 py-0.5 rounded-sm transition-colors ${
                locale === "pt"
                  ? "bg-[#0A7B64] text-white font-semibold"
                  : "text-[#51635B] hover:text-[#111A16]"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`px-1.5 py-0.5 rounded-sm transition-colors ${
                locale === "en"
                  ? "bg-[#0A7B64] text-white font-semibold"
                  : "text-[#51635B] hover:text-[#111A16]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-center"))}
            className="p-2 text-[#2B3933] hover:text-[#0A7B64] border border-[#D8E3DD] rounded-sm bg-white"
            aria-label={isEn ? "Open Product Command Center" : "Abrir Central de Comando"}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#111A16] hover:text-[#0A7B64] border border-[#D8E3DD] rounded-sm bg-white"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-b border-[#D8E3DD] bg-white px-6 py-6 shadow-lg"
        >
          <nav className="flex flex-col space-y-2" aria-label="Menu mobile">
            {navLinks.map((link) => {
              const active = isActive(link.matchPath);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-2.5 text-base font-medium tracking-tight flex items-center justify-between border-b border-[#ECF3EF] ${
                    active ? "text-[#0A7B64]" : "text-[#111A16] hover:text-[#0A7B64]"
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#51635B]" />
                </Link>
              );
            })}

            <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/decision-lab"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-semibold"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>UX Decision Lab</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/work"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#51635B] hover:text-[#111A16]"
              >
                <span>{isEn ? "All Projects Index" : "Índice de Projetos"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
