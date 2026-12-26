"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, Pause, Play, Search, X } from "lucide-react";
import type { CaseStudy } from "@/types";
import { FRAME_CONTENT } from "@/data/frame";
import { useCenterActive } from "@/lib/useCenterActive";
import { useLanguage } from "@/context/LanguageContext";
import FrameStudio from "./frame/FrameStudio";
import CaseFooterNav from "./CaseFooterNav";

const CORAL = "#FF5352";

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
          <p className="flex items-center gap-3 text-sm font-medium" style={{ color: CORAL }}>
            <span className="h-px w-8" style={{ background: CORAL }} aria-hidden />
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F5F3] sm:text-[2.75rem]">
            {title}
          </h2>
          {intro && <p className="text-base leading-relaxed text-[#BCC8C2] sm:text-lg">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-w-[2rem] items-center justify-center rounded-md bg-[#1E2925] px-2 py-1 font-mono text-xs text-[#F2F5F3] shadow-[inset_0_-2px_0_rgba(0,0,0,0.4)] ring-1 ring-[#2C3833]">
      {children}
    </kbd>
  );
}

export default function FrameInteractiveVideoCaseStudy({
  caseStudy,
  prevCase,
  nextCase,
}: {
  caseStudy: CaseStudy;
  prevCase: CaseStudy;
  nextCase: CaseStudy;
}) {
  const { locale } = useLanguage();
  const c = FRAME_CONTENT[locale];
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

  const pauseSteps = c.problem.pause;

  return (
    <article className="bg-[#0B100E] text-[#F2F5F3]">
      {/* HERO */}
      <header className="relative overflow-hidden border-b border-[#1E2925] bg-[#060807]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{ background: `${CORAL}22` }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-10 sm:px-8 md:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href="/work" className="-my-2 inline-flex items-center gap-2 py-2 text-[#8C9C95] hover:text-[#F2F5F3]">
              <ArrowLeft className="h-4 w-4" />
              {c.back}
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#121A17] px-3 py-1.5 text-xs font-medium text-[#BCC8C2] ring-1 ring-inset ring-[#24302B]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: CORAL }} />
              {c.badge}
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <p className="text-sm font-medium text-[#8C9C95]">{c.kicker}</p>
              <h1 className="text-[clamp(3rem,15.4vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
                {c.title}
                <span style={{ color: CORAL }}>.</span>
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
            <figure className="mt-14 overflow-hidden rounded-3xl bg-black ring-1 ring-white/10">
              <div className="relative aspect-[16/9]">
                <Image
                  src={caseStudy.coverImage}
                  alt={
                    locale === "en"
                      ? "Frame: YouTube-style layout with a chaptered timeline and a side panel with chapters, transcript, notes and summary"
                      : "Frame: layout no estilo YouTube, com barra dividida em capítulos e painel lateral com capítulos, transcrição, notas e resumo"
                  }
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          )}

          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-[#121A17] p-4 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#24302B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: CORAL }} />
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
                active === n.id ? "text-white" : "text-[#8C9C95] hover:bg-[#121A17] hover:text-[#F2F5F3]"
              }`}
              style={active === n.id ? { background: CORAL } : undefined}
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
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{c.problem.pauseTitle}</h3>
            <Pause className="h-5 w-5" style={{ color: CORAL }} />
          </div>
          {/* Linha do tempo no formato de uma barra de vídeo */}
          <div className="relative mt-10 hidden md:block" aria-hidden>
            <div className="h-1 rounded-full bg-white/10" />
            <div className="absolute inset-y-0 left-0 h-1 w-full rounded-full bg-gradient-to-r from-[#3DDBB0] via-[#FF5352] to-[#FF5352]/40" />
          </div>
          <ol className="relative mt-6 grid grid-cols-1 gap-4 md:-mt-[0.6rem] md:grid-cols-6 md:gap-3">
            {pauseSteps.map((s, i) => (
              <li key={s.step} className="flex gap-3 md:flex-col md:gap-4">
                <span
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-4 ring-[#060807] md:mt-0"
                  style={{ background: i === 0 ? "#3DDBB0" : CORAL }}
                />
                <div className="space-y-2">
                  <p className="font-mono text-[11px] tabular-nums text-[#8C9C95]">0{i + 1}</p>
                  <p className="text-sm leading-snug text-[#F2F5F3]">{s.step}</p>
                  {s.cost && (
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold"
                      style={{ background: `${CORAL}1F`, color: "#FF8A88" }}
                    >
                      {s.cost}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-xs text-[#8C9C95]">{c.problem.pauseNote}</p>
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
            <span className="col-span-3">{c.benchmark.cols.task}</span>
            <span className="col-span-4">{c.benchmark.cols.youtube}</span>
            <span className="col-span-5" style={{ color: CORAL }}>{c.benchmark.cols.frame}</span>
          </div>
          {c.benchmark.rows.map((r) => (
            <div key={r.task} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] bg-[#0B100E] px-6 py-5 md:grid-cols-12 md:gap-6">
              <p className="font-semibold md:col-span-3">{r.task}</p>
              <p className="flex gap-2 text-sm text-[#8C9C95] md:col-span-4">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6B65]" />
                <span>
                  <span className="font-medium text-[#BCC8C2] md:hidden">{c.benchmark.cols.youtube}: </span>
                  {r.youtube}
                </span>
              </p>
              <p className="flex gap-2 text-sm text-[#F2F5F3] md:col-span-5">
                <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: CORAL }} />
                <span>
                  <span className="font-medium md:hidden" style={{ color: CORAL }}>{c.benchmark.cols.frame}: </span>
                  {r.frame}
                </span>
              </p>
            </div>
          ))}
          <div className="flex items-start gap-3 border-t border-[#1E2925] px-6 py-5" style={{ background: `${CORAL}14` }}>
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: CORAL }} />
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
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-semibold text-white"
                  style={{ background: ["#FF5352", "#3DDBB0", "#8B7CF6"][i], color: i === 1 ? "#0B100E" : "#fff" }}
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
                    [c.users.labels.pain, p.pain, "#FF8A88"],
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
          style={{ boxShadow: `inset 6px 0 0 ${CORAL}` }}
        >
          {c.framing.hmw}
        </blockquote>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-tight">{c.framing.principlesTitle}</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {c.framing.principles.map((p, i) => (
              <div key={p.title} className="rounded-2xl p-6 ring-1 ring-[#24302B]">
                <p className="text-4xl font-semibold tabular-nums" style={{ color: CORAL }}>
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

      {/* ANATOMIA */}
      <Section id="anatomia" eyebrow={c.anatomy.eyebrow} title={c.anatomy.title} intro={c.anatomy.intro}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Wireframe anotado */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl bg-[#060807] p-4 ring-1 ring-[#1E2925] sm:p-6">
              <div className="grid grid-cols-12 gap-3">
                {/* coluna principal: vídeo + info + comentários */}
                <div className="col-span-8 space-y-3">
                  <div className="relative flex aspect-video flex-col justify-end rounded-xl bg-[#121A17] p-3 ring-1 ring-[#24302B]">
                    <Play className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 text-white/25" fill="currentColor" />
                    <div className="relative flex h-3 items-center gap-[3px]">
                      {[12, 15, 20, 21, 19, 13].map((w, i) => (
                        <span key={i} className="h-1 overflow-hidden rounded-full bg-white/15" style={{ width: `${w}%` }}>
                          {i < 2 && <span className="block h-full w-full" style={{ background: CORAL }} />}
                          {i === 2 && <span className="block h-full w-1/2" style={{ background: CORAL }} />}
                        </span>
                      ))}
                      {[18, 37, 48, 71].map((p) => (
                        <span key={p} className="absolute top-0 h-3 w-[3px] rounded-full bg-[#FACC15]" style={{ left: `${p}%` }} />
                      ))}
                      <Pin n={1} className="-top-8 left-[30%]" />
                    </div>
                  </div>
                  <div className="space-y-2 px-1">
                    <div className="h-2.5 w-3/4 rounded bg-[#2C3833]" />
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-[#2C3833]" />
                      <span className="h-2 w-16 rounded bg-[#1E2925]" />
                      <span className="ml-auto h-4 w-8 rounded-full bg-[#1E2925]" />
                      <span className="h-4 w-8 rounded-full bg-[#1E2925]" />
                      <span className="relative h-4 w-12 rounded-full text-center text-[8px] leading-4 text-white" style={{ background: CORAL }}>
                        {c.anatomy.labels.focus}
                        <Pin n={5} className="-right-3 -top-4" />
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5 rounded-lg border border-dashed border-[#24302B] p-2">
                    <p className="text-[9px] text-[#5C6B65]">{c.anatomy.labels.comments}</p>
                    <div className="h-1.5 w-5/6 rounded bg-[#1E2925]" />
                    <div className="h-1.5 w-2/3 rounded bg-[#1E2925]" />
                  </div>
                </div>
                {/* coluna lateral: painel + a seguir */}
                <div className="col-span-4 space-y-3">
                  <div className="relative flex flex-col gap-2 rounded-xl bg-[#121A17] p-2.5 ring-1 ring-[#24302B]">
                    <Pin n={3} className="-right-2 -top-2" />
                    <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
                      {c.anatomy.tabs.map((tb, i) => (
                        <span
                          key={tb}
                          className="truncate rounded px-1 py-0.5 text-center text-[8px] sm:text-[9px]"
                          style={i === 1 ? { background: "#2C3833", color: "#fff" } : { color: "#8C9C95" }}
                        >
                          {tb}
                        </span>
                      ))}
                    </div>
                    <div className="relative flex items-center gap-1 rounded-md bg-black/40 px-1.5 py-1 ring-1 ring-[#FACC15]/50">
                      <Search className="h-2.5 w-2.5 text-white/40" />
                      <span className="truncate text-[8px] text-white/50">{c.anatomy.labels.search}</span>
                      <Pin n={2} className="-left-3 -top-3" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full rounded bg-[#1E2925]" />
                      <div className="h-1.5 w-5/6 rounded bg-[#2C3833]" />
                      <div className="h-1.5 w-full rounded bg-[#1E2925]" />
                    </div>
                    <div className="relative rounded-md p-1.5" style={{ boxShadow: `inset 0 0 0 1px ${CORAL}55` }}>
                      <p className="font-mono text-[9px]" style={{ color: CORAL }}>
                        03:42
                      </p>
                      <div className="mt-1 h-1.5 w-2/3 rounded bg-[#2C3833]" />
                      <Pin n={4} className="-bottom-2 -left-2" />
                    </div>
                  </div>
                  <div className="space-y-1.5 rounded-lg border border-dashed border-[#24302B] p-2">
                    <p className="text-[9px] text-[#5C6B65]">{c.anatomy.labels.upNext}</p>
                    {[0, 1].map((i) => (
                      <div key={i} className="flex gap-1.5">
                        <span className="aspect-video w-1/2 rounded bg-[#1E2925]" />
                        <span className="mt-1 h-1.5 flex-1 rounded bg-[#1E2925]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-5 rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
              <div className="w-16 shrink-0 space-y-1.5 rounded-xl bg-[#060807] p-1.5 ring-1 ring-[#24302B]" aria-hidden>
                <div className="aspect-video rounded bg-[#1E2925]" />
                <div className="flex gap-0.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1 flex-1 rounded" style={{ background: i === 0 ? CORAL : "#2C3833" }} />
                  ))}
                </div>
                <div className="h-1.5 rounded bg-[#1E2925]" />
                <div className="h-1.5 w-3/4 rounded bg-[#1E2925]" />
                <div className="h-1.5 rounded bg-[#1E2925]" />
              </div>
              <div>
                <p className="font-semibold">{c.anatomy.mobileTitle}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{c.anatomy.mobileBody}</p>
              </div>
            </div>
          </div>

          <ol className="space-y-5 lg:col-span-4">
            {c.anatomy.pins.map((p, i) => (
              <li key={p.title} className="flex gap-4">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white"
                  style={{ background: CORAL }}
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
                    ["discarded", d.discarded, "#FF8A88"],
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
        <FrameStudio />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B] lg:col-span-7">
            <p className="font-semibold">{c.prototype.tryTitle}</p>
            <ol className="mt-4 space-y-2.5">
              {c.prototype.tries.map((t, i) => (
                <li key={t} className="flex gap-3 text-sm text-[#BCC8C2]">
                  <span className="font-mono text-xs tabular-nums" style={{ color: CORAL }}>
                    0{i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <div className="hidden rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B] md:block lg:col-span-5">
            <p className="font-semibold">{c.prototype.shortcutsTitle}</p>
            <dl className="mt-4 space-y-2.5">
              {c.prototype.shortcuts.map((s) => (
                <div key={s.action} className="flex items-center justify-between gap-4 text-sm">
                  <dt className="flex gap-1">
                    {s.keys.map((k) => (
                      <Kbd key={k}>{k}</Kbd>
                    ))}
                  </dt>
                  <dd className="text-right text-[#BCC8C2]">{s.action}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-[#8C9C95]">{c.prototype.note}</p>
          </div>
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
          {c.states.items.map((s) => (
            <div key={s.state} className="grid grid-cols-1 gap-2 border-t border-[#1E2925] px-6 py-5 md:grid-cols-12 md:gap-6">
              <p className="font-semibold md:col-span-3">{s.state}</p>
              <p className="text-sm text-[#8C9C95] md:col-span-4">{s.when}</p>
              <p className="text-sm leading-relaxed text-[#F2F5F3] md:col-span-5">{s.response}</p>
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
              <p className="text-4xl font-semibold tabular-nums tracking-tight" style={{ color: "#FF8A88" }}>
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
                <span className="font-mono text-sm tabular-nums" style={{ color: CORAL }}>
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

      <CaseFooterNav prevCase={prevCase} nextCase={nextCase} currentSlug="frame-interactive-video" />
    </article>
  );
}

function Pin({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white ring-2 ring-[#060807] ${className}`}
      style={{ background: CORAL }}
    >
      {n}
    </span>
  );
}
