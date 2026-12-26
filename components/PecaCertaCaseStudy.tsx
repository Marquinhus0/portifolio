"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, X } from "lucide-react";
import type { CaseStudy } from "@/types";
import { PECA_CERTA_CONTENT } from "@/data/pecaCerta";
import { useCenterActive } from "@/lib/useCenterActive";
import { useLanguage } from "@/context/LanguageContext";
import PecaCertaPrototype from "@/components/pecacerta/PecaCertaPrototype";
import CaseFooterNav from "@/components/CaseFooterNav";

const ACCENT = "#E8590C";

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "light" | "white" | "dark";
}) {
  const bg = tone === "dark" ? "bg-[#1C1917] text-white" : tone === "white" ? "bg-[#121A17]" : "bg-[#0B100E]";
  return (
    <section id={id} className={`scroll-mt-32 border-b border-[#24302B] py-20 md:py-24 ${bg}`}>
      <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="flex items-center gap-3 text-sm font-medium" style={{ color: ACCENT }}>
            <span className="h-px w-8" style={{ background: ACCENT }} aria-hidden />
            {eyebrow}
          </p>
          <h2
            className={`text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.75rem] ${
              tone === "dark" ? "text-white" : "text-[#F2F5F3]"
            }`}
          >
            {title}
          </h2>
          {intro && (
            <p className={`text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-white/70" : "text-[#BCC8C2]"}`}>
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function PecaCertaCaseStudy({
  caseStudy,
  prevCase,
  nextCase,
}: {
  caseStudy: CaseStudy;
  prevCase: CaseStudy;
  nextCase: CaseStudy;
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const c = PECA_CERTA_CONTENT[locale];
  const [active, setActive] = useState(c.nav[0].id);
  const navRef = useCenterActive<HTMLDivElement>(active);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    c.nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [c.nav]);

  return (
    <article className="bg-[#0B100E] text-[#F2F5F3]">
      {/* HERO */}
      <header className="relative overflow-hidden border-b border-[#24302B]">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{ background: `${ACCENT}1A` }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-10 sm:px-8 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href="/work" className="-my-2 inline-flex items-center gap-2 py-2 text-[#8C9C95] hover:text-[#F2F5F3]">
              <ArrowLeft className="h-4 w-4" />
              {isEn ? "All projects" : "Todos os projetos"}
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#121A17] px-3 py-1.5 text-xs font-medium text-[#BCC8C2] ring-1 ring-inset ring-[#24302B]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: ACCENT }} />
              {isEn ? "Independent study · Fictional data" : "Estudo autoral · Dados fictícios"}
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <p className="text-sm font-medium text-[#8C9C95]">
                {isEn ? "B2B mobile · Auto parts" : "Mobile B2B · Autopeças"}
              </p>
              <h1 className="text-[clamp(3rem,15.4vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
                {c.title}
                <span style={{ color: ACCENT }}>.</span>
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-[#BCC8C2] sm:text-xl">{c.subtitle}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:col-span-4">
              {c.meta.map((m) => (
                <div key={m.label} className="space-y-1 border-t border-[#24302B] pt-3">
                  <dt className="text-xs text-[#8C9C95]">{m.label}</dt>
                  <dd className="text-sm font-medium text-[#F2F5F3]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {caseStudy.coverImage && (
            <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-3xl bg-[#1C1917] ring-1 ring-black/5 sm:aspect-[16/9]">
              <Image
                src={caseStudy.coverImage}
                alt={isEn ? "Peça Certa app screens: plate search, part options and order tracking" : "Telas do app Peça Certa: busca por placa, opções de peça e acompanhamento do pedido"}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-cover"
              />
            </div>
          )}

          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-[#121A17] p-4 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#24302B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" />
            {c.transparency}
          </p>
        </div>
      </header>

      {/* SUBNAV */}
      <nav
        aria-label={isEn ? "Case sections" : "Seções do case"}
        className="sticky top-16 z-30 border-b border-[#24302B] bg-[#0B100E]/90 backdrop-blur-md"
      >
        <div ref={navRef} className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-2.5 scrollbar-none sm:px-8">
          {c.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors ${
                active === n.id ? "bg-[#0E8F73] text-white" : "text-[#8C9C95] hover:bg-[#121A17] hover:text-[#F2F5F3]"
              }`}
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      {/* RESUMO */}
      <section id="resumo" className="scroll-mt-32 border-b border-[#24302B] bg-[#121A17] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden px-6 sm:px-8 md:grid-cols-2">
          {c.tldr.map((item, i) => (
            <div
              key={item.label}
              className={`space-y-3 py-6 md:px-8 ${i % 2 === 0 ? "md:pl-0" : "md:border-l md:border-[#18211D]"} ${
                i > 1 ? "md:border-t md:border-[#18211D]" : ""
              } border-t border-[#18211D] first:border-t-0 md:first:border-t-0`}
            >
              <p className="font-mono text-xs tabular-nums text-[#8C9C95]">
                0{i + 1} · <span className="font-sans font-semibold text-[#F2F5F3]">{item.label}</span>
              </p>
              <p className="text-lg leading-relaxed text-[#BCC8C2]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTEXTO */}
      <Section id="contexto" eyebrow={c.context.eyebrow} title={c.context.title} intro={c.context.intro}>
        <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {c.context.steps.map((step, i) => (
            <li key={step.action} className="flex flex-col gap-4 rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#8C9C95]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#18211D] font-mono tabular-nums text-[#F2F5F3]">
                    {i + 1}
                  </span>
                  {step.actor}
                </span>
                {step.friction && (
                  <span className="rounded-full bg-[#3A1F10] px-2 py-0.5 text-[11px] font-semibold text-[#FB923C]">
                    {step.friction}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-[#F2F5F3]">{step.action}</p>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-[#3A3330] sm:grid-cols-3">
          {c.context.cost.map((k) => (
            <div key={k.label} className="bg-[#1C1917] p-6 text-white">
              <p className="text-5xl font-semibold tabular-nums tracking-tight" style={{ color: "#FDBA74" }}>
                {k.value}
              </p>
              <p className="mt-2 text-sm text-white/70">{k.label}</p>
            </div>
          ))}
        </div>
        <p className="-mt-8 text-xs text-[#8C9C95]">{c.context.costNote}</p>
      </Section>

      {/* USUÁRIOS */}
      <Section id="usuarios" tone="white" eyebrow={c.users.eyebrow} title={c.users.title} intro={c.users.intro}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {c.users.personas.map((p, idx) => (
            <div key={p.name} className="flex flex-col gap-6 rounded-3xl bg-[#0B100E] p-7 ring-1 ring-[#1E2925]">
              <div className="flex items-center gap-4">
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold text-white"
                  style={{ background: idx === 0 ? ACCENT : "#0A7B64" }}
                  aria-hidden
                >
                  {p.name.split(" ").pop()?.[0]}
                </span>
                <div>
                  <p className="text-lg font-semibold">{p.name}</p>
                  <p className="text-sm text-[#8C9C95]">{p.role}</p>
                </div>
              </div>
              <blockquote className="text-lg leading-relaxed text-[#F2F5F3]">{p.quote}</blockquote>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#3DDBB0]">{isEn ? "Needs" : "Precisa"}</p>
                  <ul className="space-y-1.5 text-sm text-[#BCC8C2]">
                    {p.needs.map((n) => (
                      <li key={n} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FB923C]">{isEn ? "Pains" : "Dores"}</p>
                  <ul className="space-y-1.5 text-sm text-[#BCC8C2]">
                    {p.pains.map((n) => (
                      <li key={n} className="flex gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-[#FB923C]" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="-mt-6 text-xs text-[#8C9C95]">{c.users.personaNote}</p>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.users.constraintsTitle}</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.users.constraints.map((k) => (
              <div key={k.title} className="rounded-2xl p-5 ring-1 ring-[#24302B]">
                <p className="font-semibold">{k.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{k.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PROBLEMA */}
      <Section id="problema" eyebrow={c.framing.eyebrow} title={c.framing.title}>
        <blockquote
          className="rounded-3xl bg-[#121A17] p-8 text-2xl font-medium leading-snug tracking-tight text-[#F2F5F3] ring-1 ring-[#24302B] sm:p-12 sm:text-3xl"
          style={{ boxShadow: `inset 6px 0 0 ${ACCENT}` }}
        >
          {c.framing.hmw}
        </blockquote>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
            <p className="text-sm font-semibold text-[#3DDBB0]">{c.framing.inLabel}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F2F5F3]">
              {c.framing.inScope.map((s) => (
                <li key={s} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl p-6 border border-dashed border-[#3A4A43]">
            <p className="text-sm font-semibold text-[#8C9C95]">{c.framing.outLabel}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8C9C95]">
              {c.framing.outScope.map((s) => (
                <li key={s} className="flex gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.framing.hypothesesTitle}</h3>
          <div className="overflow-hidden rounded-2xl bg-[#121A17] ring-1 ring-[#24302B]">
            {c.framing.hypotheses.map((h, i) => (
              <div
                key={h.hypothesis}
                className="grid grid-cols-1 gap-3 border-t border-[#18211D] p-6 first:border-t-0 md:grid-cols-12 md:gap-8"
              >
                <p className="font-mono text-xs tabular-nums text-[#8C9C95] md:col-span-1">H{i + 1}</p>
                <p className="font-medium text-[#F2F5F3] md:col-span-5">{h.hypothesis}</p>
                <p className="text-sm leading-relaxed text-[#BCC8C2] md:col-span-6">{h.test}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 pt-6">
          <div className="max-w-3xl space-y-2">
            <h3 className="text-2xl font-semibold tracking-tight">{c.journey.title}</h3>
            <p className="text-[#BCC8C2]">{c.journey.intro}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              { label: c.journey.beforeLabel, steps: c.journey.before, after: false },
              { label: c.journey.afterLabel, steps: c.journey.after, after: true },
            ].map((col) => (
              <div
                key={col.label}
                className={`rounded-3xl p-6 ${col.after ? "bg-[#1C1917] text-white" : "bg-[#121A17] ring-1 ring-[#24302B]"}`}
              >
                <p className={`text-sm font-semibold ${col.after ? "text-[#FDBA74]" : "text-[#8C9C95]"}`}>
                  {col.label} · {col.steps.length} {isEn ? "steps" : "passos"}
                </p>
                <ol className="mt-5 flex flex-wrap items-center gap-2">
                  {col.steps.map((s, i) => (
                    <li key={s} className="flex items-center gap-2">
                      <span
                        className={`rounded-xl px-3 py-2 text-sm ${
                          col.after ? "bg-white/10 text-white" : "bg-[#0B100E] text-[#BCC8C2] ring-1 ring-[#1E2925]"
                        }`}
                      >
                        {s}
                      </span>
                      {i < col.steps.length - 1 && (
                        <ArrowRight className={`h-3.5 w-3.5 ${col.after ? "text-white/40" : "text-[#3A4A43]"}`} />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* POR QUE A PLACA */}
      <Section id="placa" tone="white" eyebrow={c.plate.eyebrow} title={c.plate.title} intro={c.plate.intro}>
        <ul className="space-y-3 md:hidden">
          {c.plate.options.map((o) => (
            <li key={o.name} className={`rounded-2xl p-5 ring-1 ring-[#24302B] ${o.verdict === "chosen" ? "bg-[#1C1917]" : "bg-[#0B100E]"}`}>
              <p className="font-semibold">{o.name}</p>
              <p className="mt-1 text-xs text-[#8C9C95]">
                {c.plate.verdictLabels[o.verdict]} · {o.note}
              </p>
              <dl className="mt-3 space-y-2 border-t border-[#18211D] pt-3 text-sm">
                {o.scores.map((sc, k) => (
                  <div key={k} className="grid grid-cols-2 gap-3">
                    <dt className="text-[#8C9C95]">{c.plate.criteria[k]}</dt>
                    <dd className="text-[#BCC8C2]">{sc}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-3xl ring-1 ring-[#24302B] md:block">
          <table className="w-full min-w-[760px] text-left text-sm">
            <caption className="sr-only">{c.plate.title}</caption>
            <thead className="bg-[#0B100E] text-xs uppercase tracking-wider text-[#8C9C95]">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">{isEn ? "Entry point" : "Entrada"}</th>
                {c.plate.criteria.map((cr) => (
                  <th key={cr} scope="col" className="px-5 py-3 font-semibold">
                    {cr}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.plate.options.map((o) => (
                <tr key={o.name} className={`border-t border-[#1E2925] ${o.verdict === "chosen" ? "bg-[#1C1917]" : ""}`}>
                  <th scope="row" className="px-5 py-4 align-top font-semibold text-[#F2F5F3]">
                    <span className="block">{o.name}</span>
                    <span
                      className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold"
                      style={
                        o.verdict === "chosen"
                          ? { background: ACCENT, color: "#fff" }
                          : o.verdict === "fallback"
                            ? { background: "#3A1F10", color: "#FDBA74" }
                            : { background: "#18211D", color: "#8C9C95" }
                      }
                    >
                      {c.plate.verdictLabels[o.verdict]}
                    </span>
                    <span className="mt-1.5 block text-xs font-normal text-[#8C9C95]">{o.note}</span>
                  </th>
                  {o.scores.map((sc, k) => (
                    <td key={k} className="px-5 py-4 align-top text-[#BCC8C2]">
                      {sc}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.plate.risksTitle}</h3>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {c.plate.risks.map((r) => (
              <li key={r} className="rounded-2xl bg-[#0B100E] p-5 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#1E2925]">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ARQUITETURA */}
      <Section id="arquitetura" eyebrow={c.architecture.eyebrow} title={c.architecture.title} intro={c.architecture.intro}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {c.architecture.tabs.map((tab, i) => (
            <div key={tab.name} className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
              <p className="font-mono text-xs tabular-nums text-[#8C9C95]">{isEn ? `Tab ${i + 1}` : `Aba ${i + 1}`}</p>
              <p className="mt-1 text-xl font-semibold tracking-tight">{tab.name}</p>
              <p className="mt-1 text-sm text-[#BCC8C2]">{tab.purpose}</p>
              <ul className="mt-5 space-y-2 border-l border-[#24302B] pl-4">
                {tab.screens.map((sc) => (
                  <li key={sc.name} className="flex items-start justify-between gap-3 text-sm">
                    <span className={sc.proto ? "text-[#F2F5F3]" : "text-[#8C9C95]"}>{sc.name}</span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        sc.proto ? "bg-[#3A1F10] text-[#FDBA74]" : "border border-dashed border-[#3A4A43] text-[#8C9C95]"
                      }`}
                    >
                      {sc.proto ? c.architecture.inLabel : c.architecture.outLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.architecture.principlesTitle}</h3>
          <ol className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {c.architecture.principles.map((pr, i) => (
              <li key={pr} className="flex gap-3 rounded-2xl p-5 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#24302B]">
                <span className="font-mono text-xs tabular-nums" style={{ color: ACCENT }}>
                  0{i + 1}
                </span>
                {pr}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* FLUXO */}
      <Section id="fluxo" tone="white" eyebrow={c.flow.eyebrow} title={c.flow.title} intro={c.flow.intro}>
        <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
          <div className="hidden grid-cols-12 gap-6 bg-[#0B100E] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
            <span className="col-span-3">{c.flow.cols.screen}</span>
            <span className="col-span-4">{c.flow.cols.happy}</span>
            <span className="col-span-5">{c.flow.cols.branch}</span>
          </div>
          <ol>
            {c.flow.steps.map((st, i) => (
              <li key={st.screen} className="grid grid-cols-1 gap-2 border-t border-[#18211D] px-6 py-5 md:grid-cols-12 md:gap-6">
                <div className="flex items-center gap-3 md:col-span-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white" style={{ background: ACCENT }}>
                    {i + 1}
                  </span>
                  <span className="font-semibold">{st.screen}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#F2F5F3] md:col-span-4">
                  {st.happy}
                  {st.proto && (
                    <span className="ml-2 inline-block rounded-full bg-[#3A1F10] px-2 py-0.5 align-middle text-[10px] font-semibold text-[#FDBA74]">
                      {c.flow.protoLabel}
                    </span>
                  )}
                </p>
                <p className="text-sm leading-relaxed text-[#BCC8C2] md:col-span-5">
                  {st.branch && (
                    <>
                      <span className="sr-only">{c.flow.cols.branch}: </span>
                      {st.branch}
                      {st.branchProto && (
                        <span className="ml-2 inline-block rounded-full bg-[#3A1F10] px-2 py-0.5 align-middle text-[10px] font-semibold text-[#FDBA74]">
                          {c.flow.protoLabel}
                        </span>
                      )}
                    </>
                  )}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* DECISÕES */}
      <Section id="decisoes" eyebrow={c.decisions.eyebrow} title={c.decisions.title} intro={c.decisions.intro}>
        <div className="space-y-4">
          {c.decisions.items.map((d, i) => (
            <details
              key={d.title}
              open={i === 0}
              className="group rounded-3xl bg-[#0B100E] ring-1 ring-[#1E2925] open:bg-[#121A17] open:ring-[#24302B]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-5 p-6 sm:p-7 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-sm tabular-nums text-[#8C9C95]">0{i + 1}</span>
                <span className="flex-1 text-xl font-semibold tracking-tight">{d.title}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#121A17] text-lg ring-1 ring-[#24302B] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="grid grid-cols-1 gap-6 px-6 pb-7 sm:px-7 md:grid-cols-2">
                {(
                  [
                    ["problem", d.problem, "#8C9C95"],
                    ["choice", d.choice, "#3DDBB0"],
                    ["discarded", d.discarded, "#FB923C"],
                    ["tradeoff", d.tradeoff, "#F2F5F3"],
                  ] as const
                ).map(([key, text, color]) => (
                  <div key={key} className="space-y-1.5 border-t border-[#18211D] pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color }}>
                      {c.decisions.labels[key]}
                    </p>
                    <p className="text-sm leading-relaxed text-[#BCC8C2]">{text}</p>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* PROTÓTIPO */}
      <Section id="prototipo" tone="white" eyebrow={c.prototype.eyebrow} title={c.prototype.title} intro={c.prototype.intro}>
        <PecaCertaPrototype labels={c.prototype} />
      </Section>

      {/* ESTADOS E ERROS */}
      <Section id="estados" eyebrow={c.states.eyebrow} title={c.states.title} intro={c.states.intro}>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.states.compatTitle}</h3>
          <p className="text-sm text-[#BCC8C2]">{c.states.compatIntro}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.states.compat.map((cp) => {
              const tone = {
                ok: { bg: "#0E2A22", fg: "#6EE7C5" },
                warn: { bg: "#3A1F10", fg: "#FDBA74" },
                unknown: { bg: "#1E2925", fg: "#BCC8C2" },
                no: { bg: "#3A1414", fg: "#F3B4B4" },
              }[cp.tone];
              return (
                <div key={cp.level} className="flex flex-col gap-3 rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
                  <span className="w-fit rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: tone.bg, color: tone.fg }}>
                    {cp.level}
                  </span>
                  <dl className="space-y-2 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{c.states.compatCols.signal}</dt>
                      <dd className="text-[#BCC8C2]">{cp.signal}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{c.states.compatCols.action}</dt>
                      <dd className="text-[#F2F5F3]">{cp.action}</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.states.errorsTitle}</h3>
          <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
            <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
              <span className="col-span-3">{c.states.errorsCols.error}</span>
              <span className="col-span-4">{c.states.errorsCols.cause}</span>
              <span className="col-span-5">{c.states.errorsCols.recovery}</span>
            </div>
            {c.states.errors.map((er) => (
              <div key={er.error} className="grid grid-cols-1 gap-2 border-t border-[#18211D] px-6 py-5 md:grid-cols-12 md:gap-6">
                <p className="font-semibold md:col-span-3">{er.error}</p>
                <p className="text-sm text-[#8C9C95] md:col-span-4">{er.cause}</p>
                <p className="text-sm leading-relaxed text-[#F2F5F3] md:col-span-5">{er.recovery}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PLANO DE VALIDAÇÃO */}
      <Section id="validacao" tone="dark" eyebrow={c.validation.eyebrow} title={c.validation.title} intro={c.validation.intro}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
            <p className="font-semibold text-white">{c.validation.questionsTitle}</p>
            <ol className="mt-4 space-y-3">
              {c.validation.questions.map((q, i) => (
                <li key={q} className="flex gap-3 text-sm leading-relaxed text-white/75">
                  <span className="font-mono text-xs tabular-nums text-[#FDBA74]">Q{i + 1}</span>
                  {q}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
            <p className="font-semibold text-white">{c.validation.methodTitle}</p>
            <dl className="mt-4 space-y-3">
              {c.validation.method.map((m) => (
                <div key={m.label} className="grid grid-cols-3 gap-3 text-sm">
                  <dt className="text-white/50">{m.label}</dt>
                  <dd className="col-span-2 text-white/85">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 lg:col-span-7">
            <p className="font-semibold text-white">{c.validation.tasksTitle}</p>
            <ol className="mt-4 space-y-2.5">
              {c.validation.tasks.map((tk, i) => (
                <li key={tk} className="flex gap-3 text-sm text-white/75">
                  <span className="font-mono text-xs tabular-nums text-[#FDBA74]">T{i + 1}</span>
                  {tk}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 lg:col-span-5">
            <p className="font-semibold text-white">{c.validation.successTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {c.validation.success.map((sc) => (
                <li key={sc} className="flex gap-2.5 text-sm text-white/75">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FDBA74]" aria-hidden />
                  {sc}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight text-white">{c.validation.pilotTitle}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.metrics.items.map((m) => (
              <div key={m.metric} className="flex flex-col gap-4 rounded-2xl border border-dashed border-white/20 p-6">
                <span className="w-fit rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white/70">
                  {isEn ? "Target" : "Meta"}
                </span>
                <p className="text-4xl font-semibold tabular-nums tracking-tight text-[#FDBA74]">{m.target}</p>
                <div className="space-y-1">
                  <p className="font-semibold text-white">{m.metric}</p>
                  <p className="text-sm leading-relaxed text-white/60">{m.how}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/50">{c.metrics.note}</p>
        </div>
      </Section>

      {/* APRENDIZADOS */}
      <Section id="aprendizados" tone="white" eyebrow={c.learnings.eyebrow} title={c.learnings.title}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <ol className="space-y-6 lg:col-span-7">
            {c.learnings.items.map((l, i) => (
              <li key={l} className="flex gap-5">
                <span className="font-mono text-sm tabular-nums" style={{ color: ACCENT }}>
                  0{i + 1}
                </span>
                <p className="text-lg leading-relaxed text-[#F2F5F3]">{l}</p>
              </li>
            ))}
          </ol>
          <div className="rounded-3xl bg-[#0B100E] p-7 ring-1 ring-[#1E2925] lg:col-span-5">
            <p className="font-semibold">{c.learnings.nextTitle}</p>
            <ul className="mt-4 space-y-3 text-sm text-[#BCC8C2]">
              {c.learnings.next.map((n) => (
                <li key={n} className="flex gap-2.5">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CaseFooterNav prevCase={prevCase} nextCase={nextCase} currentSlug="peca-certa-mobile-b2b" />
    </article>
  );
}
