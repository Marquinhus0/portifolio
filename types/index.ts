/** Índice de um case: rota, metadados, listas e busca. O conteúdo fica em data/<case>.ts. */
export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  company: string;
  role: string;
  tags: string[];
  featured: boolean;
  coverImage?: string;
  isConcept?: boolean;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  domain: string;
  description: string;
  responsibilities: string[];
  impacts: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}
