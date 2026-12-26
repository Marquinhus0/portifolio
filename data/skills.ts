import type { SkillCategory } from "@/types";
import type { Locale } from "@/context/LanguageContext";

/** Competências usadas no currículo, na página Sobre e na busca. */
export const SKILLS: Record<Locale, (SkillCategory & { summary: string })[]> = {
  pt: [
    {
      category: "Produto",
      summary: "Alinho objetivos do negócio e necessidades reais antes de desenhar qualquer tela.",
      skills: ["Product Discovery", "Estratégia de produto", "Priorização", "Enquadramento de problemas", "Product Thinking", "Decisões orientadas por dados"],
    },
    {
      category: "UX e pesquisa",
      summary: "Descubro onde as pessoas travam no dia a dia e desenho fluxos mais diretos.",
      skills: ["Pesquisa com usuários", "Entrevistas", "Observação em campo", "Testes de usabilidade", "Fluxos de usuário", "Arquitetura da informação", "Mapeamento de jornadas"],
    },
    {
      category: "Design",
      summary: "Transformo telas cheias de informação em layouts claros e fáceis de usar.",
      skills: ["Figma", "Prototipação", "Design System", "UI Design", "Wireframes", "Acessibilidade", "Design QA"],
    },
    {
      category: "Tecnologia",
      summary: "Base técnica que uso para testar interações reais e conversar com desenvolvedores.",
      skills: ["React", "TypeScript", "HTML", "CSS", "Vue.js", "APIs", "Postman", "Colaboração técnica"],
    },
    {
      category: "Qualidade",
      summary: "Confiro se o que vai para o ar respeita as regras do negócio e funciona bem.",
      skills: ["QA", "Testes funcionais", "Critérios de aceite", "Casos de borda", "Testes de regressão"],
    },
  ],
  en: [
    {
      category: "Product",
      summary: "Aligning business goals and real user needs before opening Figma.",
      skills: ["Product Discovery", "Product Strategy", "Prioritization", "Problem Framing", "Product Thinking", "Data-Informed Decisions"],
    },
    {
      category: "UX and research",
      summary: "Finding where daily tasks get stuck and designing more direct flows.",
      skills: ["User Research", "User Interviews", "Field Observation", "Usability Testing", "User Flows", "Information Architecture", "Journey Mapping"],
    },
    {
      category: "Design",
      summary: "Turning dense screens into organized, consistent layouts.",
      skills: ["Figma", "Prototyping", "Design Systems", "UI Design", "Wireframes", "Accessibility", "Design QA"],
    },
    {
      category: "Technology",
      summary: "Technical base I use to test real interactions and talk with developers.",
      skills: ["React", "TypeScript", "HTML", "CSS", "Vue.js", "APIs", "Postman", "Technical Collaboration"],
    },
    {
      category: "Quality",
      summary: "Checking that what ships follows the business rules and works well.",
      skills: ["QA", "Functional Testing", "Acceptance Criteria", "Edge Cases", "Regression Testing"],
    },
  ],
};
