# Portfólio de Marcus Ritta

Portfólio de Product Designer com foco em ERP e SaaS B2B, em português e inglês.
Feito com Next.js 14 (App Router), TypeScript e Tailwind CSS.

## Sistema visual

- Tema escuro: fundo `#0B100E`, superfícies `#121A17`, bordas `#24302B`, destaque `#3DDBB0`, botão `#0E8F73`.
- Fonte Inter, texto em caixa normal, cartões e botões arredondados. `components/SectionHeading.tsx` é o cabeçalho padrão de seção.
- Os mockups de cada case mantêm as cores do próprio produto.

## Regras de conteúdo

- Não inventar números, pesquisas ou resultados. Meta aparece como meta.
- O ALFA ERP é o único case profissional. As telas são reconstruções, sob NDA.
- Os demais são estudos autorais com dados fictícios.

## Onde fica cada coisa

| O que | Onde |
| --- | --- |
| Conteúdo dos cases | `data/erp.ts`, `pecaCerta.ts`, `supply.ts`, `flow.ts`, `frame.ts`, `pulse.ts` |
| Índice dos cases (rotas, metadados, busca) | `data/cases.ts` |
| Texto dos cards da Home e de Projetos | `data/caseCards.ts` |
| Experiência e resumo do currículo | `data/careerProfile.ts` |
| Competências | `data/skills.ts` |
| Página do Figma de cada case | `data/figmaPages.ts` |
| Páginas dos cases | `components/*CaseStudy.tsx` |
| Protótipos | `components/erp`, `pecacerta`, `supply`, `flow`, `frame`, `pulse` |
| Impressão do currículo em PDF | `app/globals.css` (`@media print`) |

Para um case novo: crie o arquivo de conteúdo e o componente, registre em `data/cases.ts` e `data/caseCards.ts`
e adicione o slug em `components/CaseStudyView.tsx`.

## Comandos

```bash
# Executar em modo de desenvolvimento local
npm run dev

# Gerar build de produção
npm run build

# Iniciar servidor de produção
npm run start
```
