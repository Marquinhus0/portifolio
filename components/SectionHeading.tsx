import type { ReactNode } from "react";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
}

/** Cabeçalho de seção padrão do portfólio: índice + rótulo, título grande e apoio. */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  tone = "light",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div className="max-w-3xl space-y-4">
        <p
          className={`flex items-center gap-3 text-sm font-medium ${
            dark ? "text-[#5EE0BF]" : "text-[#0A7B64]"
          }`}
        >
          {index && (
            <span
              className={`font-mono text-xs tabular-nums ${dark ? "text-white/50" : "text-[#51635B]"}`}
            >
              {index}
            </span>
          )}
          <span className={`h-px w-8 ${dark ? "bg-white/30" : "bg-[#BDCDC4]"}`} aria-hidden />
          {eyebrow}
        </p>
        <h2
          className={`text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl ${
            dark ? "text-white" : "text-[#111A16]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-[#2B3933]"}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
