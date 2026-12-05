import { SkillCategory } from "@/types";

export const skillsData: SkillCategory[] = [
  {
    category: "PRODUCT",
    description: "Visão de produto, priorização por impacto e validação contínua antes de desenvolver.",
    skills: [
      "Product Discovery",
      "Product Strategy",
      "Prioritization",
      "Problem Framing",
      "Product Thinking",
      "Data-Informed Decisions",
    ],
  },
  {
    category: "UX & RESEARCH",
    description: "Investigação com usuários, mapeamento de jornadas e arquitetura de fluxos complexos.",
    skills: [
      "User Research",
      "User Interviews",
      "Field Observation",
      "Usability Testing",
      "User Flows",
      "Information Architecture",
      "Journey Mapping",
    ],
  },
  {
    category: "DESIGN",
    description: "Estruturação visual de alta fidelidade, design systems reutilizáveis e acessibilidade.",
    skills: [
      "Figma",
      "Prototyping",
      "Design Systems",
      "UI Design",
      "Wireframes",
      "Accessibility",
      "Design QA",
    ],
  },
  {
    category: "TECHNOLOGY",
    description: "Base técnica separada entre prototipação em código, desenvolvimento web e integração/validação de contratos com engenharia.",
    skills: [
      "React",
      "TypeScript",
      "HTML",
      "CSS",
      "Vue.js",
      "APIs",
      "Postman",
      "Technical Collaboration",
    ],
    groups: [
      {
        label: "Prototipação em Código",
        items: ["React", "TypeScript"],
      },
      {
        label: "Desenvolvimento Web",
        items: ["HTML", "CSS", "Vue.js"],
      },
      {
        label: "Integração & Validação",
        items: ["APIs", "Postman", "Technical Collaboration"],
      },
    ],
  },
  {
    category: "QUALITY",
    description: "Validação funcional pré-deploy, critérios de aceite estruturados, casos de borda e testes de regressão junto à engenharia.",
    skills: [
      "QA",
      "Functional Testing",
      "Acceptance Criteria",
      "Edge Cases",
      "Regression Testing",
    ],
  },
];
