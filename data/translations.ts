export const WORK_PAGE_TRANSLATIONS = {
  pt: {
    title: "Projetos selecionados",
    subtitle:
      "Um case profissional de ERP na ALFA Software e estudos autorais em compras, CRM, mobile B2B, vídeo e social. Todos têm algo para experimentar na própria página.",
    filterLabel: "Filtrar projetos",
    showing: (shown: number, total: number) => `Mostrando ${shown} de ${total} projetos`,
    filters: { all: "Todos", b2b: "B2B e ERP", explorations: "Explorações" },
  },
  en: {
    title: "Selected projects",
    subtitle:
      "One professional ERP case at ALFA Software plus independent studies in procurement, CRM, B2B mobile, video and social. Each one has something to try on the page itself.",
    filterLabel: "Filter projects",
    showing: (shown: number, total: number) => `Showing ${shown} of ${total} projects`,
    filters: { all: "All", b2b: "B2B and ERP", explorations: "Explorations" },
  },
} as const;
