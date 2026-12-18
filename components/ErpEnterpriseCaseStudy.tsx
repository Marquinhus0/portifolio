"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardList,
  Info,
  Package,
  Plus,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import type { CaseStudy } from "@/types";
import { ERP_CONTENT } from "@/data/erp";
import { useLanguage } from "@/context/LanguageContext";
import ErpWorkspace from "./erp/ErpWorkspace";
import CaseFooterNav from "./CaseFooterNav";

const ACCENT = "#4C8DFF";
const ACCENT_SOFT = "#8DB6FF";
const ACCENT_STRONG = "#2F6FE4";

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "base",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "base" | "raised" | "deep";
}) {
  const bg = tone === "raised" ? "bg-[#0F1513]" : tone === "deep" ? "bg-[#060807]" : "bg-[#0B100E]";
  return (
    <section id={id} className={`scroll-mt-32 border-b border-[#1E2925] py-20 md:py-24 ${bg}`}>
      <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="flex items-center gap-3 text-sm font-medium" style={{ color: ACCENT_SOFT }}>
            <span className="h-px w-8" style={{ background: ACCENT }} aria-hidden />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F5F3] sm:text-[2.75rem]">{title}</h2>
          {intro && <p className="text-base leading-relaxed text-[#BCC8C2] sm:text-lg">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Pin({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white ring-2 ring-[#060807] ${className}`}
      style={{ background: ACCENT_STRONG }}
    >
      {n}
    </span>
  );
}

export default function ErpEnterpriseCaseStudy({
  caseStudy,
  prevCase,
  nextCase,
}: {
  caseStudy: CaseStudy;
  prevCase: CaseStudy;
  nextCase: CaseStudy;
}) {
  const { locale } = useLanguage();
  const c = ERP_CONTENT[locale];
  const [active, setActive] = useState(c.nav[0].id);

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

  const personaIcons = [Search, ClipboardList, Package];
  const en = locale === "en";

  return (
    <article className="bg-[#0B100E] text-[#F2F5F3]">
      {/* HERO */}
      <header className="relative overflow-hidden border-b border-[#1E2925] bg-[#060807]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{ background: `${ACCENT}22` }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-10 sm:px-8 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href="/work" className="inline-flex items-center gap-2 text-[#8C9C95] hover:text-[#F2F5F3]">
              <ArrowLeft className="h-4 w-4" />
              {c.back}
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#121A17] px-3 py-1.5 text-xs font-medium text-[#BCC8C2] ring-1 ring-inset ring-[#24302B]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: ACCENT }} />
              {c.badge}
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <p className="text-sm font-medium text-[#8C9C95]">{c.kicker}</p>
              <h1 className="text-6xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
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
            <figure className="mt-14 overflow-hidden rounded-3xl ring-1 ring-white/10" style={{ background: "#0A0F1A" }}>
              <div className="relative aspect-[16/9]">
                <Image
                  src={caseStudy.coverImage}
                  alt={
                    en
                      ? "ALFA ERP rebuild: counter search with free stock and a pinned cart, and the 3-step checkout"
                      : "Reconstrução do ALFA ERP: busca do balcão com estoque livre e carrinho fixo, e o fechamento em 3 passos"
                  }
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="object-cover"
                />
              </div>
            </figure>
          )}

          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-[#121A17] p-4 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#24302B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} />
            {c.transparency}
          </p>
        </div>
      </header>

      {/* SUBNAV */}
      <nav
        aria-label={en ? "Case sections" : "Seções do case"}
        className="sticky top-16 z-30 border-b border-[#1E2925] bg-[#0B100E]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-2.5 scrollbar-none sm:px-8">
          {c.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors ${
                active === n.id ? "text-white" : "text-[#8C9C95] hover:bg-[#121A17] hover:text-[#F2F5F3]"
              }`}
              style={active === n.id ? { background: ACCENT_STRONG } : undefined}
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      {/* RESUMO */}
      <section id="resumo" className="scroll-mt-32 border-b border-[#1E2925] bg-[#0F1513] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 px-6 sm:px-8 md:grid-cols-2">
          {c.tldr.map((item, i) => (
            <div key={item.label} className="space-y-3 border-t border-[#1E2925] py-7">
              <p className="font-mono text-xs tabular-nums text-[#8C9C95]">
                0{i + 1} · <span className="font-sans font-semibold text-[#F2F5F3]">{item.label}</span>
              </p>
              <p className="text-lg leading-relaxed text-[#BCC8C2]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEMA */}
      <Section id="problema" eyebrow={c.problem.eyebrow} title={c.problem.title} intro={c.problem.intro}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {c.problem.fronts.map((f) => (
            <div key={f.code} className="flex flex-col gap-5 rounded-3xl bg-[#060807] p-6 ring-1 ring-[#1E2925] sm:p-7">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-semibold text-white"
                  style={{ background: ACCENT_STRONG }}
                >
                  {f.code}
                </span>
                <div>
                  <p className="text-lg font-semibold tracking-tight">{f.name}</p>
                  <p className="text-sm text-[#8C9C95]">{f.job}</p>
                </div>
              </div>
              <ul className="space-y-2.5 border-t border-[#1E2925] pt-5">
                {f.facts.map((fact) => (
                  <li key={fact} className="flex gap-2.5 text-sm text-[#F2F5F3]">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#F08C8C]" />
                    {fact}
                  </li>
                ))}
              </ul>
              <span className="mt-auto w-fit rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: `${ACCENT}22`, color: ACCENT_SOFT }}>
                {f.cost}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {c.problem.insights.map((ins, i) => (
            <div key={ins.title} className="rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
              <p className="font-mono text-xs text-[#8C9C95]">Insight 0{i + 1}</p>
              <p className="mt-3 text-lg font-semibold tracking-tight">{ins.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#BCC8C2]">{ins.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ANTES × DEPOIS */}
      <Section id="antes-depois" tone="raised" eyebrow={c.compare.eyebrow} title={c.compare.title} intro={c.compare.intro}>
        <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
          <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
            <span className="col-span-2">{c.compare.cols.task}</span>
            <span className="col-span-5">{c.compare.cols.before}</span>
            <span className="col-span-5">{c.compare.cols.after}</span>
          </div>
          {c.compare.rows.map((r) => (
            <div key={r.task} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] bg-[#0B100E] px-6 py-5 md:grid-cols-12 md:gap-6">
              <p className="font-semibold md:col-span-2">{r.task}</p>
              <p className="flex gap-2 text-sm text-[#BCC8C2] md:col-span-5">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#F08C8C]" />
                {r.before}
              </p>
              <p className="flex gap-2 text-sm text-[#F2F5F3] md:col-span-5">
                <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} />
                {r.after}
              </p>
            </div>
          ))}
          <div className="flex items-start gap-3 border-t border-[#1E2925] px-6 py-5" style={{ background: `${ACCENT}14` }}>
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} />
            <p className="font-medium">{c.compare.takeaway}</p>
          </div>
        </div>
      </Section>

      {/* PESSOAS */}
      <Section id="pessoas" eyebrow={c.users.eyebrow} title={c.users.title} intro={c.users.intro}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {c.users.personas.map((p, i) => {
            const Icon = personaIcons[i];
            return (
              <div key={p.name} className="flex flex-col gap-5 rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B]">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                    style={{ background: ["#2F6FE4", "#0F7A4F", "#B45309"][i] }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-sm text-[#8C9C95]">{p.role}</p>
                  </div>
                </div>
                <dl className="space-y-4 border-t border-[#1E2925] pt-5 text-sm">
                  {(
                    [
                      [c.users.labels.moment, p.moment, "#8C9C95"],
                      [c.users.labels.need, p.need, "#3DDBB0"],
                      [c.users.labels.pain, p.pain, ACCENT_SOFT],
                    ] as const
                  ).map(([label, text, color]) => (
                    <div key={label} className="space-y-1">
                      <dt className="text-xs font-semibold uppercase tracking-wider" style={{ color }}>
                        {label}
                      </dt>
                      <dd className="leading-relaxed text-[#F2F5F3]">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-[#8C9C95]">{c.users.note}</p>
      </Section>

      {/* ENQUADRAMENTO */}
      <Section id="enquadramento" tone="raised" eyebrow={c.framing.eyebrow} title={c.framing.title}>
        <blockquote
          className="rounded-3xl bg-[#121A17] p-8 text-2xl font-medium leading-snug tracking-tight ring-1 ring-[#24302B] sm:p-12 sm:text-3xl"
          style={{ boxShadow: `inset 6px 0 0 ${ACCENT}` }}
        >
          {c.framing.hmw}
        </blockquote>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.framing.principlesTitle}</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {c.framing.principles.map((p, i) => (
              <div key={p.title} className="rounded-2xl p-6 ring-1 ring-[#24302B]">
                <p className="text-4xl font-semibold tabular-nums" style={{ color: ACCENT_SOFT }}>
                  {i + 1}
                </p>
                <p className="mt-4 font-semibold">{p.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.framing.hypothesesTitle}</h3>
          <div className="overflow-hidden rounded-2xl bg-[#0B100E] ring-1 ring-[#24302B]">
            {c.framing.hypotheses.map((h, i) => (
              <div key={h.hypothesis} className="grid grid-cols-1 gap-3 border-t border-[#1E2925] p-6 first:border-t-0 md:grid-cols-12 md:gap-8">
                <p className="font-mono text-xs tabular-nums text-[#8C9C95] md:col-span-1">H{i + 1}</p>
                <p className="font-medium md:col-span-5">{h.hypothesis}</p>
                <p className="text-sm leading-relaxed text-[#BCC8C2] md:col-span-6">{h.test}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ARQUITETURA */}
      <Section id="arquitetura" eyebrow={c.architecture.eyebrow} title={c.architecture.title} intro={c.architecture.intro}>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.architecture.mapTitle}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {c.architecture.map.map((col) => (
              <div
                key={col.module}
                className={`rounded-2xl p-4 ring-1 ${col.focus ? "bg-[#121A17]" : "bg-transparent opacity-60"}`}
                style={{ boxShadow: col.focus ? `0 0 0 1px ${ACCENT}55` : "0 0 0 1px #24302B" }}
              >
                <p className="flex items-center gap-2 font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ background: col.focus ? ACCENT : "#4A5A53" }} />
                  {col.module}
                </p>
                <ul className="mt-3 space-y-1.5 border-l border-[#24302B] pl-3">
                  {col.items.map((it, k) => (
                    <li key={it} className={`text-sm ${col.focus && k === 0 ? "font-medium text-[#F2F5F3]" : "text-[#BCC8C2]"}`}>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.architecture.screenTitle}</h3>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="rounded-3xl bg-[#060807] p-5 ring-1 ring-[#1E2925] sm:p-8 lg:col-span-7">
              <div className="relative flex gap-3 rounded-xl bg-[#F4F6F8] p-3 text-[#0F172A] shadow-2xl">
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="relative flex h-9 items-center gap-2 rounded-lg bg-white px-3 ring-1 ring-[#D7DDE4]">
                    <Search className="h-3.5 w-3.5 text-[#64748B]" />
                    <span className="text-[12px] text-[#94A3B8]">strada</span>
                    <span className="ml-auto rounded border border-[#D7DDE4] px-1 text-[9px] text-[#64748B]">F2</span>
                    <Pin n={1} className="-left-3 -top-3" />
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white ring-1 ring-[#E3E7EC]">
                    {[
                      { n: en ? "Ceramic front brake pads" : "Pastilha de freio dianteira", free: 5, open: true },
                      { n: en ? "Front brake pads (economy)" : "Pastilha (linha econômica)", free: 0 },
                      { n: en ? "3-piece clutch kit" : "Kit embreagem 3 peças", free: 4 },
                    ].map((r, i) => (
                      <div key={r.n} className="border-b border-[#EEF1F4] last:border-b-0">
                        <div className="flex items-center gap-2 px-2.5 py-2">
                          <ChevronDown className={`h-3 w-3 text-[#94A3B8] ${r.open ? "" : "-rotate-90"}`} />
                          <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium">{r.n}</span>
                          <span className={`relative text-[13px] font-semibold tabular-nums ${r.free ? "text-[#0F7A4F]" : "text-[#B42318]"}`}>
                            {r.free}
                            {i === 0 && <Pin n={2} className="-right-5 -top-4" />}
                          </span>
                          <span
                            className="flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold text-white"
                            style={{ background: r.free ? ACCENT_STRONG : "#94A3B8" }}
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </span>
                        </div>
                        {r.open && (
                          <div className="relative mx-2.5 mb-2 grid grid-cols-2 gap-2 pl-4">
                            <span className="rounded-md bg-[#F8FAFC] px-2 py-1.5 text-[10px] text-[#475569] ring-1 ring-[#E3E7EC]">
                              {en ? "Equivalent · AP-2191" : "Equivalente · AP-2191"}
                            </span>
                            <span className="rounded-md bg-[#F8FAFC] px-2 py-1.5 text-[10px] text-[#475569] ring-1 ring-[#E3E7EC]">
                              {en ? "South branch · 14" : "Filial Sul · 14"}
                            </span>
                            <Pin n={3} className="-bottom-3 -left-2" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative w-[34%] shrink-0 rounded-lg bg-white p-2.5 ring-1 ring-[#E3E7EC]">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold">
                    <ShoppingCart className="h-3 w-3" style={{ color: ACCENT_STRONG }} />
                    {en ? "Quote" : "Orçamento"}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    <span className="block h-2 w-full rounded bg-[#EEF1F4]" />
                    <span className="block h-2 w-3/4 rounded bg-[#EEF1F4]" />
                  </div>
                  <p className="mt-3 text-[13px] font-semibold tabular-nums">R$ 751,30</p>
                  <span className="mt-2 block rounded-md py-1.5 text-center text-[10px] font-semibold text-white" style={{ background: ACCENT_STRONG }}>
                    {en ? "Close order" : "Fechar pedido"}
                  </span>
                  <Pin n={4} className="-right-3 -top-3" />
                </div>
              </div>
            </div>
            <ol className="space-y-5 lg:col-span-5">
              {c.architecture.pins.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white"
                    style={{ background: ACCENT_STRONG }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* DECISÕES */}
      <Section id="decisoes" tone="raised" eyebrow={c.decisions.eyebrow} title={c.decisions.title} intro={c.decisions.intro}>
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
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E2925] text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="grid grid-cols-1 gap-6 px-6 pb-7 sm:px-7 md:grid-cols-2">
                {(
                  [
                    ["problem", d.problem, "#8C9C95"],
                    ["choice", d.choice, "#3DDBB0"],
                    ["discarded", d.discarded, ACCENT_SOFT],
                    ["tradeoff", d.tradeoff, "#F2F5F3"],
                  ] as const
                ).map(([key, text, color]) => (
                  <div key={key} className="space-y-1.5 border-t border-[#24302B] pt-4">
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
      <Section id="prototipo" tone="deep" eyebrow={c.prototype.eyebrow} title={c.prototype.title} intro={c.prototype.intro}>
        <ErpWorkspace />
        <div className="rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
          <p className="font-semibold">{c.prototype.tryTitle}</p>
          <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2 lg:grid-cols-3">
            {c.prototype.tries.map((tr, i) => (
              <li key={tr} className="flex gap-3 text-sm text-[#BCC8C2]">
                <span className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                  0{i + 1}
                </span>
                {tr}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ESTADOS */}
      <Section id="estados" eyebrow={c.states.eyebrow} title={c.states.title} intro={c.states.intro}>
        <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
          <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
            <span className="col-span-3">{c.states.cols.state}</span>
            <span className="col-span-4">{c.states.cols.when}</span>
            <span className="col-span-5">{c.states.cols.response}</span>
          </div>
          {c.states.items.map((st) => (
            <div key={st.state} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] px-6 py-5 md:grid-cols-12 md:gap-6">
              <p className="font-semibold md:col-span-3">{st.state}</p>
              <p className="text-sm text-[#8C9C95] md:col-span-4">{st.when}</p>
              <p className="text-sm leading-relaxed text-[#F2F5F3] md:col-span-5">{st.response}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ENTREGA */}
      <Section id="entrega" tone="raised" eyebrow={c.delivery.eyebrow} title={c.delivery.title} intro={c.delivery.intro}>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.delivery.process.map((p, i) => (
            <li key={p.step} className="relative rounded-2xl bg-[#0B100E] p-5 ring-1 ring-[#24302B]">
              <p className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                0{i + 1}
              </p>
              <p className="mt-2 font-semibold">{p.step}</p>
              <p className="mt-1 text-sm text-[#BCC8C2]">{p.body}</p>
              {i < c.delivery.process.length - 1 && (
                <ArrowRight className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#4A5A53] lg:block" aria-hidden />
              )}
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {c.delivery.columns.map((col) => (
            <div key={col.title} className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B]">
              <p className="text-lg font-semibold tracking-tight">{col.title}</p>
              <ul className="mt-4 space-y-3 border-t border-[#1E2925] pt-4">
                {col.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm text-[#BCC8C2]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* RESULTADOS */}
      <Section id="resultados" tone="deep" eyebrow={c.results.eyebrow} title={c.results.title} intro={c.results.intro}>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.results.observedTitle}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.results.observed.map((o) => (
              <div key={o.title} className="flex flex-col gap-3 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <Check className="h-5 w-5" style={{ color: ACCENT_SOFT }} />
                <p className="font-semibold">{o.title}</p>
                <p className="text-sm leading-relaxed text-white/60">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.results.indicatorsTitle}</h3>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            {c.results.indicators.map((m) => (
              <div key={m.metric} className="grid grid-cols-1 gap-1 border-t border-white/10 px-6 py-4 first:border-t-0 md:grid-cols-12 md:gap-6">
                <p className="font-medium md:col-span-5">{m.metric}</p>
                <p className="text-sm text-white/60 md:col-span-7">{m.how}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/50">{c.results.note}</p>
        </div>
      </Section>

      {/* APRENDIZADOS */}
      <Section id="aprendizados" tone="raised" eyebrow={c.learnings.eyebrow} title={c.learnings.title}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <ol className="space-y-6 lg:col-span-7">
            {c.learnings.items.map((l, i) => (
              <li key={l} className="flex gap-5">
                <span className="font-mono text-sm tabular-nums" style={{ color: ACCENT_SOFT }}>
                  0{i + 1}
                </span>
                <p className="text-lg leading-relaxed">{l}</p>
              </li>
            ))}
          </ol>
          <div className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-5">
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

      <CaseFooterNav prevCase={prevCase} nextCase={nextCase} />
    </article>
  );
}
