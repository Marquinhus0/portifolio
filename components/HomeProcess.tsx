"use client";

import { Compass, GitBranch, PenTool, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeProcess() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const steps = isEn
    ? [
        {
          icon: Compass,
          title: "Understand the operation",
          body: "I talk to users, support and business to learn the routine and the rules before opening Figma.",
          output: "Routine map and real pain points",
        },
        {
          icon: GitBranch,
          title: "Frame and prioritize",
          body: "I separate what is daily from what is an exception, and agree with product and engineering what comes first.",
          output: "Clear problem and scope",
        },
        {
          icon: PenTool,
          title: "Prototype and test",
          body: "Flows and screens with Design System components, then usability testing: observation during training and rollouts, and sessions with a Figma prototype before development.",
          output: "Adjustments based on where people got stuck",
        },
        {
          icon: ShieldCheck,
          title: "Specify and ship",
          body: "I write acceptance criteria and error states, review the build with QA and follow the release with clients.",
          output: "Release reviewed before going live",
        },
      ]
    : [
        {
          icon: Compass,
          title: "Entender a operação",
          body: "Converso com usuários, suporte e negócio para aprender a rotina e as regras antes de abrir o Figma.",
          output: "Mapa da rotina e dores reais",
        },
        {
          icon: GitBranch,
          title: "Enquadrar e priorizar",
          body: "Separo o que é rotina do que é exceção e combino com produto e engenharia o que vem primeiro.",
          output: "Problema claro e escopo",
        },
        {
          icon: PenTool,
          title: "Prototipar e testar",
          body: "Fluxos e telas com componentes do Design System e teste de usabilidade: observação em treinamentos e implantações e sessões com protótipo no Figma antes do desenvolvimento.",
          output: "Ajustes a partir de onde as pessoas travaram",
        },
        {
          icon: ShieldCheck,
          title: "Especificar e entregar",
          body: "Escrevo critérios de aceite e estados de erro, reviso a entrega com QA e acompanho o lançamento nos clientes.",
          output: "Entrega revisada antes de ir ao ar",
        },
      ];

  return (
    <section id="processo" className="scroll-mt-20 border-b border-[#24302B] bg-[#121A17] py-20 md:py-28">
      <div className="mx-auto max-w-7xl space-y-14 px-6 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={isEn ? "How I work" : "Como eu trabalho"}
          title={isEn ? "From the shop floor to the release" : "Do chão da operação até a entrega"}
          description={
            isEn
              ? "My background in ERP rollouts shapes the process: I design with the business rules in hand and stay with the team until it works in production."
              : "A vivência com implantação de ERP molda meu processo: desenho com a regra de negócio na mão e fico junto do time até funcionar em produção."
          }
        />

        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-[#24302B] ring-1 ring-[#24302B] md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-5 bg-[#121A17] p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2A22] text-[#3DDBB0]">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs tabular-nums text-[#8C9C95]">0{i + 1}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold tracking-tight text-[#F2F5F3]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#BCC8C2]">{step.body}</p>
              </div>
              <p className="mt-auto border-t border-[#18211D] pt-4 text-xs font-medium text-[#3DDBB0]">
                → {step.output}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
