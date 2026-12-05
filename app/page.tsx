import Hero from "@/components/Hero";
import HomeSelectedWorkSection from "@/components/HomeSelectedWorkSection";
import ProductPositioningProcess from "@/components/ProductPositioningProcess";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import HomeAboutSection from "@/components/HomeAboutSection";
import ContactBlock from "@/components/ContactBlock";

export default function Home() {
  return (
    <div>
      {/* B. Hero: Marcus Ritta — Product Designer */}
      <Hero />

      {/* C. Projetos em destaque: 1. ALFA ERP, 2. SUPPLYHUB, 3. FLOW CRM, 4. Outros (FRAME e PULSE) */}
      <HomeSelectedWorkSection />

      {/* D. Posicionamento profissional: 01 Discovery -> 08 Delivery & QA */}
      <ProductPositioningProcess />

      {/* E. Experiência profissional: ALFA Software (2020–2023 Analista de Negócios -> 2023–Atual Product Designer) */}
      <ExperienceTimeline />

      {/* F. Competências: PRODUCT, UX & RESEARCH, DESIGN, TECHNOLOGY, QUALITY */}
      <SkillsGrid />

      {/* G. Sobre mim: Apresentação humana, trajetória, clientes e visão multidisciplinar */}
      <HomeAboutSection />

      {/* H. Contato: CTA claro para oportunidades profissionais e colaboração */}
      <ContactBlock />
    </div>
  );
}
