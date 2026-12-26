"use client";

import SectionHeading from "@/components/SectionHeading";
import { SKILLS } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";

export default function SkillsGrid() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <section id="competencias" className="scroll-mt-20 border-b border-[#24302B] bg-[#121A17] py-20 md:py-28">
      <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow={isEn ? "Skills" : "Competências"}
          title={isEn ? "Five areas I connect every day" : "Cinco frentes que conecto no dia a dia"}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SKILLS[locale].map((area, i) => (
            <div
              key={area.category}
              className={`space-y-5 rounded-2xl bg-[#0B100E] p-6 ring-1 ring-[#24302B] sm:p-7 ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${i === 4 ? "md:col-span-2" : ""}`}
            >
              <div className="space-y-2">
                <h3 className="text-xl font-semibold tracking-tight text-[#F2F5F3]">{area.category}</h3>
                <p className="text-sm leading-relaxed text-[#BCC8C2]">{area.summary}</p>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {area.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-[#121A17] px-3 py-1 text-sm text-[#F2F5F3] ring-1 ring-inset ring-[#24302B]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
