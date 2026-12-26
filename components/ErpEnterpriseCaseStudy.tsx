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
import { ERP_CONTENT, type Evidence } from "@/data/erp";
import { useCenterActive } from "@/lib/useCenterActive";
import { useLanguage } from "@/context/LanguageContext";
import ErpWorkspace from "./erp/ErpWorkspace";
import CaseFooterNav from "./CaseFooterNav";

const ACCENT = "#4C8DFF";
const ACCENT_SOFT = "#8DB6FF";
const ACCENT_STRONG = "#2F6FE4";

const EVIDENCE_STYLE: Record<Evidence, { fg: string; bg: string; ring: string }> = {
  proven: { fg: "#7BE8C8", bg: "#0E2A22", ring: "#1F5A48" },
  observed: { fg: "#A9C6FF", bg: "#0F1B33", ring: "#2A4A86" },
  analysis: { fg: "#F0C674", bg: "#2A2110", ring: "#5C4A1F" },
  goal: { fg: "#BCC8C2", bg: "transparent", ring: "#4A5A53" },
  rebuild: { fg: "#BCC8C2", bg: "#1A211E", ring: "#33413B" },
  hypothesis: { fg: "#D9B8FF", bg: "#1E1530", ring: "#4A3770" },
  pending: { fg: "#8C9C95", bg: "transparent", ring: "#33413B" },
};

function Tag({ tag, label }: { tag: Evidence; label: string }) {
  const s = EVIDENCE_STYLE[tag];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
        tag === "goal" || tag === "pending" ? "border border-dashed" : ""
      }`}
      style={{
        color: s.fg,
        background: s.bg,
        borderColor: tag === "goal" || tag === "pending" ? s.ring : undefined,
        boxShadow: tag === "goal" || tag === "pending" ? undefined : `inset 0 0 0 1px ${s.ring}`,
      }}
    >
      {label}
    </span>
  );
}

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
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-32 border-b border-[#1E2925] py-20 md:py-24 ${bg}`}>
      <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="flex items-center gap-3 text-sm font-medium" style={{ color: ACCENT_SOFT }}>
            <span className="h-px w-8" style={{ background: ACCENT }} aria-hidden />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F5F3] sm:text-[2.5rem]">
            {title}
          </h2>
          {intro && <p className="text-base leading-relaxed text-[#BCC8C2] sm:text-lg">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function H3({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h3 className="text-xl font-semibold tracking-tight">{children}</h3>
      {aside}
    </div>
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
  const ev = c.evidence;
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

  const personaIcons = [Search, ClipboardList, Package];
  const en = locale === "en";
  const material = c.exploration.material.filter((m) => m.src);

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
            <div className="space-y-6 lg:col-span-7">
              <p className="text-sm font-medium text-[#8C9C95]">{c.kicker}</p>
              <h1 className="text-[clamp(3rem,15.4vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
                {c.title}
                <span style={{ color: ACCENT }}>.</span>
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-[#BCC8C2] sm:text-xl">{c.subtitle}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:col-span-5">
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
                      ? "Conceptual rebuild of ALFA ERP: counter search with free stock and a pinned cart, and the 3-step checkout"
                      : "Reconstrução conceitual do ALFA ERP: busca do balcão com estoque livre e carrinho fixo, e o fechamento em 3 passos"
                  }
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur">
                  {c.coverCaption}
                </span>
              </div>
            </figure>
          )}

          <div role="note" className="mt-6 flex items-start gap-3 rounded-2xl bg-[#121A17] p-4 text-sm leading-relaxed ring-1 ring-[#24302B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} aria-hidden />
            <div className="space-y-1.5">
              <p className="text-[#F2F5F3]">{c.notice}</p>
              <p className="text-[#8C9C95]">{c.nda}</p>
            </div>
          </div>
        </div>
      </header>

      {/* SUBNAV */}
      <nav
        aria-label={en ? "Case sections" : "Seções do case"}
        className="sticky top-16 z-30 border-b border-[#1E2925] bg-[#0B100E]/90 backdrop-blur-md"
      >
        <div ref={navRef} className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 py-2.5 scrollbar-none sm:px-8">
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

      {/* 01 VISÃO GERAL */}
      <Section id="visao-geral" tone="raised" eyebrow={c.overview.eyebrow} title={c.overview.title}>
        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {c.overview.tldr.map((item) => (
            <div key={item.label} className="space-y-3 border-t border-[#1E2925] py-7">
              <p className="text-sm font-semibold text-[#F2F5F3]">{item.label}</p>
              <p className="text-lg leading-relaxed text-[#BCC8C2]">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-[#0B100E] p-6 ring-1 ring-[#24302B]">
          <p className="text-sm font-semibold">{c.overview.legendTitle}</p>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.overview.legend.map((l) => (
              <li key={l.tag} className="flex items-start gap-3 text-sm text-[#BCC8C2]">
                <Tag tag={l.tag} label={ev[l.tag]} />
                <span className="leading-relaxed">{l.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 02 CONTEXTO */}
      <Section id="contexto" eyebrow={c.context.eyebrow} title={c.context.title} intro={c.context.intro}>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.context.facts.map((f) => (
            <div key={f.label} className="rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{f.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#F2F5F3]">{f.text}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-4">
          <H3>{c.context.roleTitle}</H3>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {c.context.roles.map((r) => (
              <li key={r.period} className="rounded-2xl p-6 ring-1 ring-[#24302B]">
                <p className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                  {r.period}
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight">{r.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{r.body}</p>
                <ul className="mt-4 space-y-2 border-t border-[#1E2925] pt-4">
                  {r.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm text-[#BCC8C2]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5A53]" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm font-medium text-[#F2F5F3]">{r.inCase}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-[#8C9C95]">{c.context.timelineNote}</p>
        </div>

        <div className="space-y-4">
          <H3>{c.context.mapTitle}</H3>
          <p className="max-w-3xl text-sm leading-relaxed text-[#BCC8C2]">{c.context.mapIntro}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {c.context.map.map((col) => (
              <div
                key={col.module}
                className={`rounded-2xl p-4 ${col.focus ? "bg-[#121A17]" : "bg-transparent"}`}
                style={{ boxShadow: col.focus ? `0 0 0 1px ${ACCENT}55` : "0 0 0 1px #24302B" }}
              >
                <p className={`flex items-center gap-2 font-semibold ${col.focus ? "" : "text-[#8C9C95]"}`}>
                  <span className="h-2 w-2 rounded-full" style={{ background: col.focus ? ACCENT : "#4A5A53" }} aria-hidden />
                  {col.module}
                </p>
                <ul className="mt-3 space-y-1.5 border-l border-[#24302B] pl-3">
                  {col.items.map((it, k) => (
                    <li
                      key={it}
                      className={`text-sm ${col.focus && k === 0 ? "font-medium text-[#F2F5F3]" : col.focus ? "text-[#BCC8C2]" : "text-[#8C9C95]"}`}
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <H3>{c.context.peopleTitle}</H3>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {c.context.personas.map((p, i) => {
              const Icon = personaIcons[i];
              return (
                <div key={p.name} className="flex flex-col gap-5 rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B]">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white"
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
                        [c.context.labels.moment, p.moment],
                        [c.context.labels.need, p.need],
                        [c.context.labels.pain, p.pain],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label} className="space-y-1">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{label}</dt>
                        <dd className="leading-relaxed text-[#F2F5F3]">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#8C9C95]">{c.context.personaNote}</p>
        </div>
      </Section>

      {/* 03 TESTES E INSIGHTS */}
      <Section id="testes" tone="raised" eyebrow={c.research.eyebrow} title={c.research.title} intro={c.research.intro}>
        <div className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] sm:p-8" style={{ boxShadow: `inset 4px 0 0 ${ACCENT}` }}>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: ACCENT_SOFT }}>
            {c.research.objectiveTitle}
          </p>
          <p className="mt-2 text-lg leading-relaxed sm:text-xl">{c.research.objective}</p>
        </div>

        <H3>{c.research.contextTitle}</H3>
        <div className="-mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-9">
            {c.research.methods.map((m) => (
              <div key={m.title} className="rounded-2xl bg-[#0B100E] p-6 ring-1 ring-[#24302B]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{c.research.methodsTitle}</p>
                <p className="mt-2 font-semibold">{m.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{m.body}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-[#0B100E] p-6 ring-1 ring-[#24302B] lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{c.research.scopeTitle}</p>
            <ul className="mt-3 space-y-2">
              {c.research.scope.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: ACCENT }} aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <H3>{c.research.tasksTitle}</H3>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.research.tasks.map((tk, i) => (
              <li key={tk.task} className="rounded-2xl bg-[#0B100E] p-5 ring-1 ring-[#24302B]">
                <p className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                  T{i + 1} · <span className="font-sans text-[#8C9C95]">{tk.routine}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F2F5F3]">{tk.task}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <H3 aside={<Tag tag="observed" label={ev.observed} />}>{c.research.behaviorsTitle}</H3>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {c.research.behaviors.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl bg-[#0B100E] p-5 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#24302B]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} aria-hidden />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <H3 aside={<Tag tag="observed" label={ev.observed} />}>{c.research.findingsTitle}</H3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {c.research.findings.map((f) => (
              <div key={f.title} className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B]">
                <p className="text-lg font-semibold tracking-tight">{f.title}</p>
                <dl className="mt-5 space-y-4 border-t border-[#1E2925] pt-5 text-sm">
                  <div className="space-y-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{c.research.findingLabels.saw}</dt>
                    <dd className="leading-relaxed text-[#BCC8C2]">{f.saw}</dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider" style={{ color: ACCENT_SOFT }}>
                      {c.research.findingLabels.changed}
                    </dt>
                    <dd className="leading-relaxed text-[#F2F5F3]">{f.changed}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <H3>{c.research.iterationsTitle}</H3>
          <p className="max-w-3xl text-sm leading-relaxed text-[#BCC8C2]">{c.research.iterationsIntro}</p>
          <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {c.research.iterations.map((it) => (
              <li key={it.area} className="rounded-2xl bg-[#0B100E] p-5 ring-1 ring-[#24302B]">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <span className="rounded-md bg-[#1E2925] px-1.5 py-0.5 font-mono text-[11px] text-[#8C9C95]">v1</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#4A5A53]" aria-hidden />
                  <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-white" style={{ background: ACCENT_STRONG }}>
                    final
                  </span>
                  <span className="ml-1">{it.area}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#BCC8C2]">{it.body}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-[#8C9C95]">{c.research.iterationsNote}</p>
        </div>

        <div className="space-y-4">
          <H3 aside={<Tag tag="analysis" label={ev.analysis} />}>{c.research.hypothesesTitle}</H3>
          <p className="max-w-3xl text-sm leading-relaxed text-[#BCC8C2]">{c.research.hypothesesIntro}</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {c.research.hypotheses.map((h) => (
              <div key={h.title} className="rounded-2xl border border-dashed border-[#33413B] p-6">
                <p className="font-semibold">{h.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{h.body}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#8C9C95]">{c.research.limits}</p>
        </div>
      </Section>

      {/* 04 ENQUADRAMENTO */}
      <Section id="problemas" eyebrow={c.framing.eyebrow} title={c.framing.title} intro={c.framing.intro}>
        <blockquote
          className="rounded-3xl bg-[#121A17] p-8 text-xl font-medium leading-snug tracking-tight ring-1 ring-[#24302B] sm:p-10 sm:text-2xl"
          style={{ boxShadow: `inset 6px 0 0 ${ACCENT}` }}
        >
          {c.framing.hmw}
        </blockquote>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {c.framing.modules.map((m) => (
            <div key={m.code} className="flex flex-col rounded-3xl bg-[#060807] p-6 ring-1 ring-[#1E2925] sm:p-7">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl font-mono text-sm font-semibold text-white"
                  style={{ background: ACCENT_STRONG }}
                  aria-hidden
                >
                  {m.code}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{m.name}</h3>
              </div>
              <dl className="mt-5 space-y-4 border-t border-[#1E2925] pt-5 text-sm">
                {(
                  [
                    ["problem", m.problem],
                    ["context", m.context],
                    ["need", m.need],
                    ["constraint", m.constraint],
                    ["hypothesis", m.hypothesis],
                  ] as const
                ).map(([key, text]) => (
                  <div key={key} className="space-y-1">
                    <dt
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: key === "hypothesis" ? ACCENT_SOFT : "#8C9C95" }}
                    >
                      {c.framing.labels[key]}
                    </dt>
                    <dd className={`leading-relaxed ${key === "hypothesis" ? "text-[#F2F5F3]" : "text-[#BCC8C2]"}`}>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <H3>{c.framing.principlesTitle}</H3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {c.framing.principles.map((p, i) => (
              <div key={p.title} className="rounded-2xl p-6 ring-1 ring-[#24302B]">
                <p className="font-mono text-sm tabular-nums" style={{ color: ACCENT_SOFT }}>
                  0{i + 1}
                </p>
                <p className="mt-3 font-semibold">{p.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 05 DECISÕES */}
      <Section id="decisoes" tone="raised" eyebrow={c.decisions.eyebrow} title={c.decisions.title} intro={c.decisions.intro}>
        <div className="space-y-3">
          {c.decisions.items.map((d, i) => (
            <details
              key={d.title}
              open={i === 0}
              className="group rounded-3xl bg-[#0B100E] ring-1 ring-[#1E2925] open:bg-[#121A17] open:ring-[#24302B]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:gap-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-sm tabular-nums text-[#8C9C95]">0{i + 1}</span>
                <span className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-lg font-semibold tracking-tight sm:text-xl">{d.title}</span>
                  <Tag tag={d.basis} label={ev[d.basis]} />
                </span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E2925] transition-transform group-open:rotate-180"
                  aria-hidden
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </summary>
              <div className="grid grid-cols-1 gap-6 px-5 pb-6 sm:px-6 md:grid-cols-3">
                {(
                  [
                    ["why", d.why],
                    ["alternatives", d.alternatives],
                    ["tradeoff", d.tradeoff],
                  ] as const
                ).map(([key, text]) => (
                  <div key={key} className="space-y-1.5 border-t border-[#24302B] pt-4">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: key === "why" ? ACCENT_SOFT : "#8C9C95" }}
                    >
                      {c.decisions.labels[key]}
                    </p>
                    <p className="text-sm leading-relaxed text-[#BCC8C2]">{text}</p>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>

        <div className="space-y-4">
          <H3 aside={<Tag tag="rebuild" label={ev.rebuild} />}>{c.decisions.compareTitle}</H3>
          <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
            <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
              <span className="col-span-2">{c.decisions.compareCols.task}</span>
              <span className="col-span-5">{c.decisions.compareCols.before}</span>
              <span className="col-span-5">{c.decisions.compareCols.after}</span>
            </div>
            {c.decisions.compare.map((r) => (
              <div key={r.task} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] bg-[#0B100E] px-6 py-5 md:grid-cols-12 md:gap-6">
                <p className="font-semibold md:col-span-2">{r.task}</p>
                <p className="flex gap-2 text-sm text-[#BCC8C2] md:col-span-5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-[#F08C8C]" aria-hidden />
                  <span>
                    <span className="sr-only">{c.decisions.compareCols.before}: </span>
                    {r.before}
                  </span>
                </p>
                <p className="flex gap-2 text-sm text-[#F2F5F3] md:col-span-5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} aria-hidden />
                  <span>
                    <span className="sr-only">{c.decisions.compareCols.after}: </span>
                    {r.after}
                  </span>
                </p>
              </div>
            ))}
            <div className="flex items-start gap-3 border-t border-[#1E2925] px-6 py-5" style={{ background: `${ACCENT}14` }}>
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT_SOFT }} aria-hidden />
              <p className="font-medium">{c.decisions.takeaway}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 06 EXPLORAÇÃO */}
      <Section id="exploracao" eyebrow={c.exploration.eyebrow} title={c.exploration.title} intro={c.exploration.intro}>
        <div className="space-y-4">
          <H3>{c.exploration.flowTitle}</H3>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {c.exploration.flow.map((f, i) => (
              <li key={f.step} className="relative rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
                <p className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                  {f.step}
                </p>
                <p className="mt-2 font-semibold">{f.screen}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{f.body}</p>
                {i < c.exploration.flow.length - 1 && (
                  <ArrowRight className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#4A5A53] lg:block" aria-hidden />
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <H3 aside={<Tag tag="rebuild" label={ev.rebuild} />}>{c.exploration.anatomyTitle}</H3>
          <p className="text-sm text-[#8C9C95]">{c.exploration.anatomyIntro}</p>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="rounded-3xl bg-[#060807] p-5 ring-1 ring-[#1E2925] sm:p-8 lg:col-span-7" aria-hidden>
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
              {c.exploration.pins.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white"
                    style={{ background: ACCENT_STRONG }}
                    aria-hidden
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
          <H3>{c.exploration.componentsTitle}</H3>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.exploration.components.map((comp) => (
              <li key={comp.name} className="rounded-2xl p-5 ring-1 ring-[#24302B]">
                <p className="font-semibold">{comp.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{comp.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <H3>{c.exploration.statesTitle}</H3>
          <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
            <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
              <span className="col-span-3">{c.exploration.statesCols.state}</span>
              <span className="col-span-4">{c.exploration.statesCols.when}</span>
              <span className="col-span-5">{c.exploration.statesCols.response}</span>
            </div>
            {c.exploration.states.map((st) => (
              <div key={st.state} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] px-6 py-5 md:grid-cols-12 md:gap-6">
                <p className="font-semibold md:col-span-3">{st.state}</p>
                <p className="text-sm text-[#8C9C95] md:col-span-4">{st.when}</p>
                <p className="text-sm leading-relaxed text-[#F2F5F3] md:col-span-5">{st.response}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="comparador" className="scroll-mt-32 space-y-5 rounded-[2rem] bg-[#060807] p-4 ring-1 ring-[#1E2925] sm:p-6">
          <div className="space-y-2">
            <H3 aside={<Tag tag="rebuild" label={ev.rebuild} />}>{c.exploration.prototypeTitle}</H3>
            <p className="max-w-3xl text-sm leading-relaxed text-[#BCC8C2]">{c.exploration.prototypeIntro}</p>
          </div>
          <ErpWorkspace />
          <div className="rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
            <p className="font-semibold">{c.exploration.tryTitle}</p>
            <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2 lg:grid-cols-3">
              {c.exploration.tries.map((tr, i) => (
                <li key={tr} className="flex gap-3 text-sm text-[#BCC8C2]">
                  <span className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                    0{i + 1}
                  </span>
                  {tr}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-4">
          <H3>{c.exploration.materialTitle}</H3>
          <p className="text-sm text-[#BCC8C2]">{c.exploration.materialIntro}</p>
          <div className="overflow-hidden rounded-3xl ring-1 ring-[#24302B]">
            <div className="hidden grid-cols-12 gap-6 bg-[#121A17] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8C9C95] md:grid">
              <span className="col-span-4">{c.exploration.materialCols.item}</span>
              <span className="col-span-2">{c.exploration.materialCols.status}</span>
              <span className="col-span-6">{c.exploration.materialCols.where}</span>
            </div>
            {c.exploration.materialIndex.map((m) => (
              <div key={m.item} className="grid grid-cols-1 items-center gap-2 border-t border-[#1E2925] px-6 py-4 md:grid-cols-12 md:gap-6">
                <p className="font-semibold md:col-span-4">{m.item}</p>
                <div className="md:col-span-2">
                  <Tag tag={m.status} label={ev[m.status]} />
                </div>
                <p className="text-sm text-[#BCC8C2] md:col-span-6">{m.where}</p>
              </div>
            ))}
          </div>
          {material.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {material.map((m) => (
                <figure key={m.src} className="overflow-hidden rounded-2xl bg-[#121A17] ring-1 ring-[#24302B]">
                  <div className="relative aspect-[16/10]">
                    <Image src={m.src as string} alt={m.title} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                  </div>
                  <figcaption className="flex items-start justify-between gap-3 p-4 text-sm">
                    <span>
                      <span className="font-semibold">{m.title}</span>
                      <span className="block text-[#8C9C95]">{m.caption}</span>
                    </span>
                    <Tag tag={m.kind === "original" ? "proven" : "rebuild"} label={m.kind === "original" ? "Original" : ev.rebuild} />
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          <p className="max-w-3xl text-sm leading-relaxed text-[#8C9C95]">{c.exploration.materialNote}</p>
        </div>
      </Section>

      {/* 07 VALIDAÇÃO E QA */}
      <Section id="validacao" tone="raised" eyebrow={c.validation.eyebrow} title={c.validation.title} intro={c.validation.intro}>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {c.validation.chain.map((s, i) => (
            <li key={s.step} className="relative rounded-2xl bg-[#0B100E] p-4 ring-1 ring-[#24302B]">
              <p className="font-mono text-xs tabular-nums" style={{ color: ACCENT_SOFT }}>
                0{i + 1}
              </p>
              <p className="mt-2 text-sm font-semibold">{s.step}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#BCC8C2]">{s.body}</p>
              {i < c.validation.chain.length - 1 && (
                <ArrowRight className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#4A5A53] lg:block" aria-hidden />
              )}
            </li>
          ))}
        </ol>
        <p role="note" className="flex items-start gap-3 rounded-2xl border border-dashed border-[#33413B] p-4 text-sm leading-relaxed text-[#BCC8C2]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C9C95]" aria-hidden />
          {c.validation.caveat}
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {(
            [
              [c.validation.criteriaTitle, c.validation.criteria],
              [c.validation.qaTitle, c.validation.qa],
            ] as const
          ).map(([title, items]) => (
            <div key={title} className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B]">
              <p className="text-lg font-semibold tracking-tight">{title}</p>
              <ul className="mt-4 space-y-3 border-t border-[#1E2925] pt-4">
                {items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-sm text-[#BCC8C2]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 08 RESULTADOS E APRENDIZADOS */}
      <Section id="resultados" tone="deep" eyebrow={c.results.eyebrow} title={c.results.title} intro={c.results.intro}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-3xl bg-white/[0.03] p-7 ring-1 ring-white/10 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-lg font-semibold tracking-tight">{c.results.provenTitle}</p>
              <Tag tag="proven" label={ev.proven} />
            </div>
            {c.results.proven.map((p) => (
              <div key={p.title} className="mt-4">
                <p className="text-2xl font-semibold tracking-tight">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#BCC8C2]">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-white/[0.03] p-7 ring-1 ring-white/10 lg:col-span-5">
            <p className="text-lg font-semibold tracking-tight">{c.results.deliveriesTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {c.results.deliveries.map((d) => (
                <li key={d} className="flex gap-2.5 text-sm text-[#BCC8C2]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-[#33413B] p-6">
          <p className="font-semibold">{c.results.measuredTitle}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{c.results.measured}</p>
        </div>

        <div className="space-y-4">
          <H3>{c.results.indicatorsTitle}</H3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {(
              [
                [c.results.trackedLabel, c.results.tracked, false],
                [c.results.proposedLabel, c.results.proposed, true],
              ] as const
            ).map(([label, items, dashed]) => (
              <div
                key={label}
                className={`rounded-2xl p-6 ${dashed ? "border border-dashed border-[#33413B]" : "bg-white/[0.03] ring-1 ring-white/10"}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C9C95]">{label}</p>
                <ul className="mt-4 space-y-4">
                  {items.map((m) => (
                    <li key={m.metric}>
                      <p className="font-medium">{m.metric}</p>
                      <p className="mt-0.5 text-sm text-[#8C9C95]">{m.how}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#8C9C95]">{c.results.indicatorsNote}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-4">
            <H3 aside={<Tag tag="observed" label={ev.observed} />}>{c.results.qualitativeTitle}</H3>
            <ul className="space-y-3">
              {c.results.qualitative.map((q) => (
                <li key={q.title} className="rounded-2xl bg-white/[0.03] p-5 ring-1 ring-white/10">
                  <p className="font-semibold">{q.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{q.body}</p>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#8C9C95]">{c.results.qualitativeNote}</p>
          </div>
          <div className="space-y-4">
            <H3 aside={<Tag tag="goal" label={ev.goal} />}>{c.results.goalsTitle}</H3>
            <ul className="space-y-3 rounded-2xl border border-dashed border-[#33413B] p-5">
              {c.results.goals.map((g) => (
                <li key={g} className="flex gap-2.5 text-sm text-[#BCC8C2]">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8C9C95]" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <H3 aside={<Tag tag="hypothesis" label={ev.hypothesis} />}>{c.results.hypothesesTitle}</H3>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            {c.results.hypotheses.map((h) => (
              <div key={h.hypothesis} className="grid grid-cols-1 gap-1 border-t border-white/10 px-6 py-4 first:border-t-0 md:grid-cols-12 md:gap-6">
                <p className="font-medium md:col-span-7">{h.hypothesis}</p>
                <p className="text-sm text-[#8C9C95] md:col-span-5">{h.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <H3>{c.results.learningsTitle}</H3>
            <ol className="space-y-5">
              {c.results.learnings.map((l, i) => (
                <li key={l} className="flex gap-5">
                  <span className="font-mono text-sm tabular-nums" style={{ color: ACCENT_SOFT }}>
                    0{i + 1}
                  </span>
                  <p className="text-lg leading-relaxed">{l}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="h-fit rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-5">
            <p className="font-semibold">{c.results.nextTitle}</p>
            <ul className="mt-4 space-y-3 text-sm text-[#BCC8C2]">
              {c.results.next.map((n) => (
                <li key={n} className="flex gap-2.5">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" aria-hidden />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CaseFooterNav prevCase={prevCase} nextCase={nextCase} currentSlug="erp-enterprise-redesign" />
    </article>
  );
}
