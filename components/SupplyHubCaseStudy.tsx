"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, Minus, X } from "lucide-react";
import type { CaseStudy } from "@/types";
import { SUPPLY_CONTENT } from "@/data/supply";
import { useCenterActive } from "@/lib/useCenterActive";
import { useLanguage } from "@/context/LanguageContext";
import SupplyWorkspace from "./supply/SupplyWorkspace";
import CaseFooterNav from "./CaseFooterNav";

const ACCENT = "#2FB673";
const ACCENT_SOFT = "#6FD9A2";
const ON_ACCENT = "#04130B";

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
      className={`absolute z-10 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold ring-2 ring-[#060807] ${className}`}
      style={{ background: ACCENT, color: ON_ACCENT }}
    >
      {n}
    </span>
  );
}

export default function SupplyHubCaseStudy({
  caseStudy,
  prevCase,
  nextCase,
}: {
  caseStudy: CaseStudy;
  prevCase: CaseStudy;
  nextCase: CaseStudy;
}) {
  const { locale } = useLanguage();
  const c = SUPPLY_CONTENT[locale];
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
      <header className="relative overflow-hidden border-b border-[#1E2925] bg-[#060807]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{ background: `${ACCENT}1F` }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-10 sm:px-8 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href="/work" className="-my-2 inline-flex items-center gap-2 py-2 text-[#8C9C95] hover:text-[#F2F5F3]">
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
            <figure className="mt-14 overflow-hidden rounded-3xl ring-1 ring-white/10" style={{ background: "#08130D" }}>
              <div className="relative aspect-[16/9]">
                <Image
                  src={caseStudy.coverImage}
                  alt={
                    locale === "en"
                      ? "SupplyHub: the quote map comparing suppliers by total cost, and the approval summary with limits by amount"
                      : "SupplyHub: mapa de cotação comparando fornecedores pelo custo total e resumo de aprovação com alçadas por valor"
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
        aria-label={locale === "en" ? "Case sections" : "Seções do case"}
        className="sticky top-16 z-30 border-b border-[#1E2925] bg-[#0B100E]/90 backdrop-blur-md"
      >
        <div ref={navRef} className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-2.5 scrollbar-none sm:px-8">
          {c.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition-colors ${
                active === n.id ? "font-medium" : "text-[#8C9C95] hover:bg-[#121A17] hover:text-[#F2F5F3]"
              }`}
              style={active === n.id ? { background: ACCENT, color: ON_ACCENT } : undefined}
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
        <div className="rounded-3xl bg-[#060807] p-6 ring-1 ring-[#1E2925] sm:p-10">
          <h3 className="text-lg font-semibold">{c.problem.journeyTitle}</h3>
          <ol className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-6">
            {c.problem.journey.map((st, i) => {
              const last = i === c.problem.journey.length - 1;
              return (
                <li key={st.step} className="relative flex gap-3 md:flex-col">
                  <div
                    className="flex h-full flex-1 flex-col gap-3 rounded-2xl p-4"
                    style={{
                      background: i === 0 ? "rgba(61,219,176,0.06)" : `rgba(232,163,23,${0.03 + i * 0.022})`,
                      boxShadow: `0 0 0 1px ${i === 0 ? "rgba(61,219,176,0.25)" : last ? `${ACCENT}66` : "#24302B"}`,
                    }}
                  >
                    <p className="font-mono text-[11px] tabular-nums text-[#8C9C95]">0{i + 1}</p>
                    <p className="text-sm leading-snug text-[#F2F5F3]">{st.step}</p>
                    {st.cost && (
                      <span
                        className="mt-auto inline-block w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold"
                        style={{ background: `${ACCENT}22`, color: ACCENT_SOFT }}
                      >
                        {st.cost}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-xs text-[#8C9C95]">{c.problem.journeyNote}</p>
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

      {/* BENCHMARK */}
      <Section id="benchmark" tone="raised" eyebrow={c.benchmark.eyebrow} title={c.benchmark.title} intro={c.benchmark.intro}>
        <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
          <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
            <span className="col-span-2">{c.benchmark.cols.product}</span>
            <span className="col-span-4">{c.benchmark.cols.strong}</span>
            <span className="col-span-6">{c.benchmark.cols.breaks}</span>
          </div>
          {c.benchmark.rows.map((r) => (
            <div key={r.product} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] bg-[#0B100E] px-6 py-5 md:grid-cols-12 md:gap-6">
              <p className="font-semibold md:col-span-2">{r.product}</p>
              <p className="flex gap-2 text-sm text-[#BCC8C2] md:col-span-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" />
                {r.strong}
              </p>
              <p className="flex gap-2 text-sm text-[#F2F5F3] md:col-span-6">
                <X className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} />
                {r.breaks}
              </p>
            </div>
          ))}
          <div className="flex items-start gap-3 border-t border-[#1E2925] px-6 py-5" style={{ background: `${ACCENT}14` }}>
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} />
            <p className="font-medium">{c.benchmark.takeaway}</p>
          </div>
        </div>
      </Section>

      {/* PESSOAS */}
      <Section id="pessoas" eyebrow={c.users.eyebrow} title={c.users.title} intro={c.users.intro}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {c.users.personas.map((p, i) => (
            <div key={p.name} className="flex flex-col gap-5 rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B]">
              <div className="flex items-center gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-semibold"
                  style={{ background: ["#2FB673", "#3F6FD8", "#C9772B"][i], color: i === 0 ? ON_ACCENT : "#fff" }}
                  aria-hidden
                >
                  {p.name[0]}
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
          ))}
        </div>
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
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {c.architecture.map.map((col, i) => (
              <div key={col.area} className="rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
                <p className="flex items-center gap-2 font-semibold">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-lg font-mono text-[11px]"
                    style={i === 0 ? { background: ACCENT, color: ON_ACCENT } : { background: "#1E2925", color: ACCENT_SOFT }}
                  >
                    {i + 1}
                  </span>
                  {col.area}
                </p>
                <p className="mt-2 text-sm text-[#F2F5F3]">{col.question}</p>
                <ul className="mt-3 space-y-1.5 border-l border-[#24302B] pl-3">
                  {col.items.map((it) => (
                    <li key={it} className="text-sm text-[#BCC8C2]">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.architecture.stagesTitle}</h3>
          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-5">
            {c.architecture.stages.map((st, i) => (
              <li key={st.name} className="relative rounded-2xl p-4 ring-1 ring-[#24302B]" style={{ background: `rgba(47,182,115,${0.03 + i * 0.03})` }}>
                <p className="font-mono text-[11px] tabular-nums text-[#8C9C95]">0{i + 1}</p>
                <p className="mt-1 font-semibold">{st.name}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#BCC8C2]">{st.exit}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.architecture.cardTitle}</h3>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="rounded-3xl bg-[#060807] p-8 ring-1 ring-[#1E2925] sm:p-12 lg:col-span-7">
              <div className="relative mx-auto max-w-[260px] rounded-xl bg-white text-[#17201C] shadow-2xl">
                <div className="relative border-b border-[#EEF1EF] px-4 py-3">
                  <p className="flex items-center gap-2 text-[14px] font-semibold">
                    <span className="rounded bg-[#16845A] px-1 text-[11px] font-bold text-white">{locale === "en" ? "1st" : "1º"}</span>
                    Fortpack Distribuidora
                  </p>
                  <span className="mt-1.5 inline-block rounded bg-[#E7F5EE] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#0F6B47]">
                    {locale === "en" ? "Lowest total cost" : "Menor custo total"}
                  </span>
                  <Pin n={1} className="-left-11 top-3" />
                </div>
                <div className="relative space-y-2 px-4 py-3 text-[12.5px] tabular-nums">
                  <p className="flex justify-between">
                    <span className="text-[#6B7872]">{locale === "en" ? "Pallet" : "Palete"}</span>
                    <span>R$ 97,50</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-[#6B7872]">{locale === "en" ? "Stretch film" : "Filme stretch"}</span>
                    <span className="rounded bg-[#E7F5EE] px-1.5 font-medium text-[#0F6B47]">R$ 36,90</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-[#6B7872]">{locale === "en" ? "Tape" : "Fita"}</span>
                    <span className="rounded bg-[#E7F5EE] px-1.5 font-medium text-[#0F6B47]">R$ 3,95</span>
                  </p>
                  <Pin n={2} className="-right-11 top-9" />
                </div>
                <div className="relative bg-[#F6F8F7] px-4 py-3">
                  <p className="flex justify-between text-[12px] text-[#5B6862]">
                    <span>{locale === "en" ? "Freight" : "Frete"}</span>
                    <span>{locale === "en" ? "Free (CIF)" : "Grátis (CIF)"}</span>
                  </p>
                  <p className="mt-1 flex items-baseline justify-between">
                    <span className="text-[12px] font-semibold">{locale === "en" ? "Total cost" : "Custo total"}</span>
                    <span className="text-[17px] font-bold tabular-nums text-[#0F6B47]">R$ 57.550,50</span>
                  </p>
                  <Pin n={3} className="-left-11 top-5" />
                </div>
                <div className="relative px-4 py-3 text-[12px] text-[#4B5852]">
                  <p>{locale === "en" ? "5 days · 21 days" : "5 dias · 21 dias"}</p>
                  <Pin n={4} className="-right-11 top-2" />
                </div>
              </div>
            </div>
            <ol className="space-y-5 lg:col-span-5">
              {c.architecture.pins.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold"
                    style={{ background: ACCENT, color: ON_ACCENT }}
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

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.permissions.title}</h3>
          <p className="text-sm text-[#BCC8C2]">{c.permissions.intro}</p>
          <div className="overflow-x-auto rounded-2xl ring-1 ring-[#24302B]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#121A17] text-xs text-[#8C9C95]">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">
                    {locale === "en" ? "Role" : "Papel"}
                  </th>
                  {c.permissions.actions.map((a) => (
                    <th key={a} scope="col" className="px-4 py-3 text-center font-medium">
                      {a}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.permissions.roles.map((r) => (
                  <tr key={r.role} className="border-t border-[#1E2925]">
                    <th scope="row" className="px-5 py-3.5 font-medium">
                      {r.role}
                      <span className="block text-xs font-normal text-[#8C9C95]">{r.limit}</span>
                    </th>
                    {r.can.map((ok, i) => (
                      <td key={i} className="px-4 py-3.5 text-center">
                        {ok ? (
                          <Check className="mx-auto h-4 w-4" style={{ color: ACCENT }} aria-label={locale === "en" ? "Yes" : "Sim"} />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-[#4A5A53]" aria-label={locale === "en" ? "No" : "Não"} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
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
        <SupplyWorkspace />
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

      {/* MÉTRICAS */}
      <Section id="medir" tone="deep" eyebrow={c.metrics.eyebrow} title={c.metrics.title} intro={c.metrics.intro}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.metrics.items.map((m) => (
            <div key={m.metric} className="flex flex-col gap-4 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <span className="w-fit rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white/70">
                {c.metrics.targetLabel}
              </span>
              <p className="text-4xl font-semibold tabular-nums tracking-tight" style={{ color: ACCENT_SOFT }}>
                {m.target}
              </p>
              <div className="space-y-1">
                <p className="font-semibold">{m.metric}</p>
                <p className="text-sm leading-relaxed text-white/60">{m.how}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-white/50">{c.metrics.note}</p>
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

      <CaseFooterNav prevCase={prevCase} nextCase={nextCase} currentSlug="supplyhub-procurement-b2b" />
    </article>
  );
}
