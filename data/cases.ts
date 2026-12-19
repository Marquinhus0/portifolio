import { CaseStudy } from "@/types";

export const casesData: CaseStudy[] = [
  // REAL PRODUCTION TRACK RECORD (ALFA Software • NDA-Safe) — Featured First
  // 01 — ERP CORPORATIVO ENTERPRISE: Real Product Redesign (NDA-Safe)
  {
    id: "case-01",
    slug: "erp-enterprise-redesign",
    coverImage: "/cases/erp-alfa-cover.jpg",
    number: "01",
    title: "ALFA ERP: Evolução da experiência de um sistema de gestão para autopeças",
    subtitle:
      "Como redesenhei fluxos de vendas, fechamento de pedidos e reposição de estoque para deixar um sistema real mais claro, rápido e seguro no dia a dia.",
    category: "ERP Corporativo • Setor de Autopeças (Case Real)",
    year: "2020 - Atual",
    company: "ALFA Software (Versão Anonimizada • NDA-Safe)",
    role: "Product Designer",
    duration: "Atuação Contínua em Produto Real",
    tags: [
      "CASE REAL",
      "NDA-Safe",
      "ERP Autopeças",
      "Pesquisa & Fluxos",
      "Design System",
      "Implantação & QA",
    ],
    featured: true,
    isConcept: false,
    conceptBadge: "NDA-SAFE",

    overview:
      "O ALFA ERP é um sistema de gestão usado diariamente por distribuidoras e lojas de autopeças. Na ALFA Software, participei de perto da evolução do produto: entendi as dores dos clientes, organizei fluxos, desenhei telas no Figma e acompanhei a entrega junto aos desenvolvedores em frentes como vendas, fechamento de pedidos e compras.",
    context:
      "Meu trabalho conectava o que o cliente precisava na operação, as regras fiscais e comerciais do negócio e o que fazia sentido construir com o time técnico.",
    problem:
      "O estudo mostra 3 frentes práticas (1. Balcão de vendas, 2. Fechamento de pedidos e 3. Sugestão de compras), onde telas antigas e cheias de campos faziam o usuário perder tempo e cometer erros.",

    users: [
      {
        target: "Vendedor de Balcão e Televendas",
        needs:
          "Achar peças rápido por código, nome ou veículo e fechar o pedido sem errar pagamento ou entrega.",
        behaviors:
          "Atende vários clientes ao mesmo tempo, usa muito o teclado e precisa bater o olho no estoque livre.",
        painPoints:
          "Telas antigas com dezenas de filtros soltos e botões sem nome claro dificultavam o atendimento.",
      },
      {
        target: "Comprador e Gestor de Estoque",
        needs:
          "Ver logo quais peças estão acabando e ajustar quantidades antes de gerar o pedido de compra.",
        behaviors:
          "Analisa giro de vendas, saldo das lojas e último preço pago em listas grandes.",
        painPoints:
          "Painéis cheios de siglas técnicas deixavam o treinamento demorado e geravam retrabalho.",
      },
    ],

    research: {
      approach:
        "Contato direto com usuários reais durante implantações em clientes, conversas com suporte e acompanhamento da rotina nas lojas.",
      keyQuestions: [
        "Quais telas geram mais dúvidas quando treinamos uma equipe nova?",
        "Quais campos são usados em quase toda venda e quais só aparecem em exceções?",
        "Como transformar reclamações do suporte em melhorias claras para desenvolvimento e testes?",
      ],
      activities: [
        "Participação direta em mais de 15 implantações completas em clientes B2B",
        "Criação de um roteiro simples para registrar e priorizar feedbacks reais",
        "Criação de guias visuais ilustrados para ajudar no treinamento dos clientes",
      ],
    },

    hypotheses: [
      {
        hypothesis: "Mostrar primeiro o essencial na rotina rápida",
        rationale:
          "Deixar opções raras recolhidas mantém a tela limpa para 90% dos atendimentos sem tirar recursos avançados.",
      },
      {
        hypothesis: "Componentes padronizados + revisão de QA",
        rationale:
          "Usar os mesmos componentes no Figma e revisar a tela antes de ir ao ar evita diferenças visuais entre módulos.",
      },
    ],

    insights: [
      {
        title: "Insight 01: A implantação real mostra onde a tela trava",
        description:
          "Ver o cliente usando o sistema no balcão mostrou que o problema não era falta de função, mas excesso de informação disputando espaço.",
      },
      {
        title: "Insight 02: Feedback bem anotado vira melhoria rápida",
        description:
          "Organizar os relatos de suporte e implantação ajudou produto e engenharia a atacarem o problema certo sem retrabalho.",
      },
    ],

    opportunity:
      "Organizar as telas por ordem de uso, padronizar componentes no Figma e guiar o usuário passo a passo nas tarefas mais críticas.",
    goals: [
      "Facilitar o aprendizado de quem está começando a usar Vendas, Compras, Estoque e Financeiro",
      "Criar componentes reutilizáveis no Figma para agilizar novas telas",
      "Unir escuta de clientes e testes funcionais (QA) na rotina do time",
    ],
    constraints: [
      "Sigilo comercial (NDA): telas reconstruídas com marcas, códigos e valores fictícios",
      "Regras fiscais, cálculo de impostos e múltiplos estoques que não podiam perder precisão",
    ],

    process: [
      "01. Escuta em Campo & 15+ Implantações B2B",
      "02. Organização dos Feedbacks dos Clientes",
      "03. Rascunhos, Fluxos & Protótipos no Figma",
      "04. Biblioteca de Componentes & Testes (QA)",
      "05. Implantação Assistida & Guias Visuais",
    ],

    flows: {
      title: "Ciclo Campo → Design → Código → Teste",
      description:
        "Fluxo contínuo aplicado na ALFA Software para transformar problemas reais de uso em telas melhores.",
      diagramSteps: [
        "Campo: Observação real em mais de 15 implantações em clientes",
        "Prioridade: Registro organizado das principais dores e dúvidas",
        "Design: Fluxos claros e componentes padronizados no Figma",
        "Entrega: Alinhamento com devs, testes de QA e apoio no treinamento",
      ],
    },

    wireframes: {
      title: "Comparativo Antes & Depois (Anonimizado)",
      description:
        "Comparação prática entre o modelo antigo sobrecarregado e a nova organização limpa e guiada.",
      focusPoints: [
        "Busca única e filtros extras recolhidos no Balcão de Vendas",
        "Fechamento de pedido em 3 passos claros com resumo de valores fixo",
        "Sugestão de compras destacando primeiro o que corre risco de faltar",
      ],
    },

    ui: {
      title: "Biblioteca de Componentes & Guias Visuais",
      description:
        "Padronização de tabelas, botões e alertas no Figma acompanhada de manuais ilustrados para os clientes.",
      systemHighlights: [
        "Componentes prontos que aceleraram o desenho de novas telas do ERP",
        "Base de apoio visual com passo a passo simples para reduzir chamados",
      ],
    },

    prototype: {
      description:
        "Comparador interativo Antes & Depois em React (100% anonimizado) mostrando Balcão de Vendas, Fechamento de Pedido e Sugestão de Compras.",
      type: "Comparador Interativo Antes & Depois (NDA-Safe)",
      linkPlaceholder: "Disponível logo abaixo nesta página",
    },

    validation: {
      method: "Validação com Clientes, QA Funcional & Acompanhamento em Loja",
      description:
        "Revisão dos fluxos com usuários reais somada a testes detalhados antes da atualização e apoio no pós-entrega.",
      findings: [
        "Menos dúvidas repetidas durante o treinamento de novos operadores",
        "Fluxos críticos mais fáceis de entender sem depender de decorar códigos",
      ],
    },

    solution: {
      summary:
        "Evolução contínua de um ERP real baseada em vivência de campo, organização visual e parceria próxima com o desenvolvimento.",
      keyFeatures: [
        {
          title: "15+ Implantações B2B na Prática",
          description:
            "Contato direto com a operação real de Compras, Vendas, Estoque e Financeiro.",
        },
        {
          title: "Roteiro Oficial de Feedbacks",
          description:
            "Método adotado internamente para organizar pedidos e dores reais dos clientes.",
        },
        {
          title: "Componentes no Figma & QA",
          description:
            "Padrão visual consistente combinado com critérios claros de teste junto aos devs.",
        },
        {
          title: "Manuais Visuais Práticos",
          description:
            "Documentação ilustrada que dá mais autonomia para a equipe do cliente no dia a dia.",
        },
      ],
    },

    results: {
      summary:
        "Entregas reais construídas na ALFA Software (2020 - Atual), respeitando o sigilo do projeto:",
      metrics: [
        {
          label: "Vivência Real",
          value: "15+ Implantações B2B",
          type: "real",
        },
        {
          label: "Processo Adotado",
          value: "Método Oficial de Feedbacks",
          type: "real",
        },
        {
          label: "Resultado Prático",
          value: "Treinamento Mais Simples",
          type: "real",
        },
      ],
    },

    learnings: [
      "Em sistemas de gestão usados 8 horas por dia, clareza visual vale muito mais do que efeitos decorativos.",
      "Conhecer bem as regras de negócio ajuda o designer a conversar de igual para igual com engenharia e QA.",
      "Componentes organizados e bons guias visuais economizam tempo do time inteiro.",
    ],

    galleryPlaceholders: [],
  },


  // 02 — PEÇA CERTA: Mobile B2B para oficinas (Estudo Autoral, dados fictícios)
  {
    id: "case-06",
    slug: "peca-certa-mobile-b2b",
    coverImage: "/cases/peca-certa-cover.jpg",
    number: "02",
    title: "Peça Certa: pedido de autopeças pela placa do carro",
    subtitle:
      "App mobile para oficinas pedirem peças à distribuidora pela placa, com compatibilidade, preço e prazo de entrega na mesma tela.",
    category: "Estudo Autoral Mobile B2B • Autopeças & Oficinas",
    year: "2026 (Estudo Autoral)",
    company: "Estudo Autoral (Dados Fictícios)",
    role: "Product Designer (end-to-end)",
    duration: "Jornada, fluxos, UI, estados de erro e protótipo em código",
    tags: ["Estudo Autoral", "Mobile B2B", "Autopeças", "Estados de Erro", "Protótipo"],
    featured: true,
    isConcept: true,
    conceptBadge: "ESTUDO AUTORAL",
    conceptNote:
      "Parte de uma situação vista nas implantações de ERP. Marcas, placas, preços e estoques são fictícios; números de medição são metas.",

    overview:
      "Oficinas pequenas não têm estoque e pedem peças à distribuidora por WhatsApp e telefone. O Peça Certa troca essa conversa por um app onde a busca começa pela placa do carro.",
    context:
      "O vendedor de balcão atende balcão, telefone e WhatsApp ao mesmo tempo e precisa traduzir áudios e fotos em itens do ERP.",
    problem:
      "Pedidos vagos geram vai e volta sobre versão e motor, e a peça errada deixa o carro parado no elevador.",

    users: [
      {
        target: "Mecânico / dono de oficina",
        needs: "Achar a peça que serve no carro e saber preço e prazo antes de ligar para o cliente.",
        behaviors: "Usa o celular com uma mão, no galpão, com sinal fraco.",
        painPoints: "Peça errada, repetir informações a cada mensagem, não saber quando a peça chega.",
      },
      {
        target: "Vendedor de balcão e televendas",
        needs: "Receber pedidos completos com o veículo identificado.",
        painPoints: "Áudios longos, fotos sem contexto e devoluções por aplicação errada.",
      },
    ],
    research: {
      approach:
        "Estudo autoral a partir da vivência em implantações de ERP em distribuidoras, com plano de teste moderado com mecânicos e vendedores.",
      keyQuestions: [
        "Começar pela placa reduz o vai e volta sobre versão e motor?",
        "Mostrar o prazo em minutos muda a escolha entre marcas?",
        "Que ressalva de aplicação o mecânico precisa ver antes de pedir?",
      ],
      activities: [
        "Mapeamento da jornada atual via WhatsApp",
        "Personas do mecânico e do vendedor de balcão",
        "Protótipo navegável com cenários de exceção",
      ],
    },
    insights: [
      {
        title: "O problema real é confirmar que a peça serve",
        description: "Achar a peça é fácil para quem conhece o catálogo; o erro nasce na aplicação (versão, motor, chassi).",
      },
      {
        title: "Prazo pesa tanto quanto preço",
        description: "Com o carro no elevador, chegar antes pode valer mais do que a opção mais barata.",
      },
    ],
    opportunity: "Tirar a tradução do balcão do caminho crítico: o pedido já chega com veículo identificado e peça compatível.",
    goals: [
      "Pedido completo em menos de 2 minutos",
      "Menos devoluções por aplicação errada",
      "Menos pedidos que viram ligação para o balcão",
    ],
    constraints: [
      "Uso com uma mão, mãos sujas e sinal fraco",
      "Dependência de base de placas e de cálculo de prazo por filial",
    ],
    process: [
      "01. Jornada atual e custo do pedido via WhatsApp",
      "02. Personas e contexto de uso",
      "03. Enquadramento, escopo e hipóteses",
      "04. Decisões de design com alternativas",
      "05. Protótipo e estados de exceção",
      "06. Plano de medição",
    ],
    flows: {
      title: "Placa → Sistema → Opções compatíveis → Pedido → Entrega",
      description: "Fluxo principal em 4 toques, com o vendedor entrando apenas em exceções.",
      diagramSteps: ["Placa", "Sistema", "Opções compatíveis", "Pedido com prazo", "Acompanhamento"],
    },
    wireframes: {
      title: "Card de peça com compatibilidade, preço e prazo",
      description: "O card concentra a informação que evita a devolução.",
      focusPoints: ["Selo \"serve no seu carro\"", "Ressalva de aplicação em destaque", "Prazo de chegada ao lado do preço"],
    },
    ui: {
      title: "UI mobile de alto contraste",
      description: "Alvos grandes, ação principal no alcance do polegar e contraste para uso em galpão.",
      systemHighlights: ["Botões de 56px", "Laranja reservado para ação e alerta", "Placa no padrão Mercosul"],
    },
    systemStates: [
      { state: "Placa não encontrada", scenario: "Carro importado ou placa nova", solution: "Fallback por marca, modelo, ano e motor" },
      { state: "Sem estoque na filial", scenario: "Peça só em outra filial", solution: "Outra filial com novo prazo e equivalente disponível" },
      { state: "Sem conexão", scenario: "Sinal cai no galpão", solution: "Pedido salvo e enviado quando a conexão volta" },
    ],
    prototype: {
      description: "Protótipo navegável em React com 4 cenários: caminho feliz, placa não encontrada, sem estoque e sem conexão.",
      type: "Protótipo Mobile Interativo",
      linkPlaceholder: "Disponível nesta página",
    },
    validation: {
      method: "Plano de teste moderado",
      description: "Teste com 5 mecânicos e 2 vendedores de balcão, comparando com pedidos via WhatsApp.",
      findings: ["Ainda não testado: as metas abaixo orientam o piloto"],
    },
    solution: {
      summary: "Busca pela placa, catálogo filtrado pelo veículo e pedido com prazo de chegada.",
      keyFeatures: [
        { title: "Busca pela placa", description: "Identifica marca, modelo, ano e motor antes do catálogo." },
        { title: "Compatibilidade com ressalva", description: "Mostra o que conferir antes de pedir." },
        { title: "Prazo ao lado do preço", description: "Ordenação padrão por tempo de chegada." },
        { title: "Pedido preso à placa", description: "Histórico por carro para recompra e devolução." },
      ],
    },
    results: {
      summary: "Metas para um piloto (não são resultados):",
      metrics: [
        { label: "Tempo até o pedido", value: "< 2 min", type: "metric_goal" },
        { label: "Devolução por aplicação errada", value: "−50%", type: "metric_goal" },
        { label: "Pedidos que viram ligação", value: "< 15%", type: "metric_goal" },
      ],
    },
    learnings: [
      "No B2B mobile, a tela mais importante é a que evita o erro caro.",
      "Desenhar exceções junto com o fluxo feliz já entrega critérios de aceite.",
    ],
    galleryPlaceholders: [],
  },

  // CONCEPTUAL STUDIES (Estudos Autorais com Dados Fictícios)
  // 02 — SUPPLYHUB: B2B Procurement
  {
    id: "case-02",
    slug: "supplyhub-procurement-b2b",
    coverImage: "/cases/supplyhub-studio-cover.jpg",
    number: "03",
    title: "SupplyHub: comprar pelo custo total, aprovar com contexto",
    subtitle:
      "Estudo autoral para organizar compras corporativas: abertura de pedido, cotação com vários fornecedores, cálculo do custo real (com impostos e frete) e aprovação por valor.",
    category: "Estudo Autoral B2B • Compras & Fornecedores",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Fluxos B2B, UX/UI & Protótipo em React)",
    duration: "4 semanas (Pesquisa, Fluxos, Tabela Comparativa & Código)",
    tags: [
      "Compras B2B",
      "Cotações",
      "Comparação de Fornecedores",
      "Custo Total",
      "Fluxo de Aprovação",
      "Estudo Autoral",
    ],
    featured: true,
    isConcept: true,
    conceptBadge: "ESTUDO AUTORAL B2B",

    overview:
      "O SupplyHub é um estudo autoral criado para organizar o ciclo de compras entre empresas: do pedido interno à comparação justa entre fornecedores e aprovação da diretoria.",
    context:
      "Em muitas indústrias e distribuidoras, as cotações chegam por e-mail e PDFs diferentes. Fica difícil somar preço unitário, impostos e frete sem errar na planilha ou atrasar a aprovação.",
    problem:
      "Como colocar várias propostas lado a lado em uma tela simples de ler, que mostre o custo real da compra e destrave a aprovação dos gestores?",

    users: [
      {
        target: "Perfil 01: Comprador Técnico (Lucas, 35)",
        needs:
          "Pedir orçamento para vários fornecedores de uma vez e comparar preço, impostos e prazo lado a lado.",
        behaviors:
          "Negocia descontos por lote e precisa mostrar números claros para justificar de quem comprou.",
        painPoints:
          "Perde horas copiando valores de PDFs diferentes para montar planilhas na mão.",
      },
      {
        target: "Perfil 02: Gerente de Compras (Bruno, 41)",
        needs:
          "Ver o comparativo e o motivo da escolha antes de aprovar, sem abrir planilha.",
        behaviors:
          "Aprova pedidos entre reuniões, muitas vezes pelo celular.",
        painPoints:
          "Aprovar sem contexto ou devolver pedindo mais informação e atrasar a compra.",
      },
      {
        target: "Perfil 03: Diretora Financeira (Cláudia, 48)",
        needs:
          "Aprovar compras grandes com rapidez, vendo quanto foi economizado e por que aquele fornecedor foi escolhido.",
        behaviors:
          "Analisa pedidos entre reuniões e precisa bater o olho no resumo sem abrir vários anexos.",
        painPoints:
          "Pedidos parados porque faltam informações básicas ou comparativos confiáveis.",
      },
    ],

    research: {
      approach:
        "Estudo de ferramentas de compras corporativas (como SAP Ariba, Coupa e Mercado Eletrônico) para entender onde os compradores mais perdem tempo ao comparar propostas.",
      keyQuestions: [
        "Como mostrar impostos e frete de um jeito claro sem esconder o preço unitário do item?",
        "Como agilizar a aprovação da gerência sem perder o controle do orçamento?",
      ],
      activities: [
        "Mapeamento das etapas desde a solicitação interna até o envio da Ordem de Compra",
        "Desenho da tabela comparativa com cálculo automático do custo final",
      ],
    },

    insights: [
      {
        title: "Insight 01: O menor preço unitário pode sair mais caro",
        description:
          "Um fornecedor com preço baixo na peça muitas vezes cobra frete alto ou demora demais para entregar. A tela precisa somar tudo automaticamente.",
      },
    ],

    opportunity:
      "Criar uma tabela comparativa limpa que some impostos e frete sozinha, destaque a melhor opção e encaminhe para aprovação em poucos cliques.",
    goals: [
      "Desenhar a tabela de comparação entre fornecedores com alertas claros de preço e prazo",
      "Organizar as regras de aprovação conforme o valor total do pedido",
    ],
    constraints: [
      "Muitos números na mesma tela (impostos, frete, prazos e lotes) que precisam continuar fáceis de ler",
    ],

    process: [
      "01. Mapeamento da Jornada de Compra",
      "02. Rascunhos da Tabela Comparativa",
      "03. Design Visual Limpo e Protótipo Funcional",
    ],

    flows: {
      title: "Caminho do Pedido de Compra",
      description:
        "Desde o momento em que um setor pede o material até a escolha do fornecedor e liberação do pedido.",
      diagramSteps: [
        "Solicitação: Setor informa o item, a quantidade e a urgência",
        "Cotação: Disparo do pedido de orçamento para os fornecedores",
        "Comparação: Tabela soma preço, impostos e frete lado a lado",
        "Aprovação: Gestor confere a economia e libera a Ordem de Compra",
      ],
    },

    wireframes: {
      title: "Estrutura da Tabela Comparativa",
      description:
        "Colunas organizadas lado a lado para comparar fornecedores sem precisar rolar várias telas.",
      focusPoints: [
        "Selo verde destacando a proposta mais vantajosa no custo total",
        "Detalhes de frete e impostos fáceis de conferir em cada proposta",
      ],
    },

    ui: {
      title: "Visual Limpo para Tabelas de Números",
      description:
        "Cores claras, bom espaçamento e destaques pontuais para quem passa o dia analisando valores e prazos.",
      systemHighlights: [
        "Destaques visuais rápidos para melhor custo final e menor prazo de entrega",
        "Linha do tempo mostrando em qual etapa da aprovação o pedido está",
      ],
    },

    prototype: {
      description:
        "Painel interativo do SupplyHub com tabela de cotações, comparação de fornecedores e fluxo de aprovação.",
      type: "Protótipo Interativo de Compras B2B",
      linkPlaceholder: "Disponível nesta página",
    },

    validation: {
      method: "Revisão de Usabilidade e Regras de Negócio",
      description:
        "Critérios criados para testar se a leitura lado a lado é mais rápida e segura do que usar abas separadas.",
      findings: [
        "Meta do desenho: mostrar frete e impostos juntos para evitar escolhas erradas",
      ],
    },

    solution: {
      summary:
        "O SupplyHub substitui planilhas soltas por uma tela única onde comprar bem e aprovar com segurança fica simples.",
      keyFeatures: [
        {
          title: "Comparação Automática de Custo Total",
          description:
            "Soma preço, impostos e frete para mostrar qual proposta realmente compensa.",
        },
        {
          title: "Aprovação por Limite de Valor",
          description:
            "Encaminha o pedido automaticamente para o gestor certo conforme o valor da compra.",
        },
      ],
    },

    results: {
      summary:
        "Indicadores que seriam acompanhados em uma operação real (metas de estudo autoral):",
      metrics: [
        {
          label: "Agilidade na Compra",
          value: "Tempo até fechar a cotação",
          type: "metric_goal",
        },
        {
          label: "Economia Real",
          value: "% economizado no custo final",
          type: "metric_goal",
        },
      ],
    },

    learnings: [
      "Em telas financeiras e de compras, mostrar claramente de onde vem cada valor gera confiança imediata no usuário.",
    ],

    galleryPlaceholders: [
      {
        title: "Tabela Comparativa de Cotações",
        caption: "Comparação direta de propostas somando impostos e frete",
        type: "interface",
      },
    ],
  },

  // 03 — Flow CRM: B2B Commercial Operations & Sales Pipeline
  {
    id: "case-03",
    slug: "flow-crm-b2b",
    coverImage: "/cases/flow-crm-studio-cover.jpg",
    number: "04",
    title: "Flow CRM: o dia do vendedor B2B, sem negócio esquecido",
    subtitle:
      "Estudo autoral de CRM para vendas entre empresas: visão clara do funil, alertas de clientes sem retorno e ações rápidas para o vendedor ganhar tempo.",
    category: "Estudo Autoral CRM • Vendas B2B",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Fluxos Comerciais, UX/UI & Protótipo em React)",
    duration: "4 semanas (Fluxo de Vendas, Quadro Kanban & Código)",
    tags: [
      "Flow CRM",
      "CRM B2B",
      "Quadro Kanban",
      "Gestão de Clientes",
      "Produtividade Comercial",
      "Estudo Autoral",
    ],
    featured: true,
    isConcept: true,
    conceptBadge: "ESTUDO AUTORAL CRM",

    overview:
      "O Flow CRM foi pensado para equipes comerciais B2B que fazem vendas mais longas e consultivas. Ele substitui planilhas soltas por um quadro visual simples que acompanha desde o primeiro contato até o contrato fechado.",
    context:
      "No dia a dia comercial, os contatos chegam por indicação, site, telefone e WhatsApp. Sem uma ferramenta prática, negócios esfriam por falta de retorno e ninguém sabe ao certo por que algumas vendas foram perdidas.",
    problem:
      "Como criar um CRM que mostre logo de cara quem precisa de atenção hoje, quanto há em negociação e qual é o próximo passo, sem tomar o tempo do vendedor com cadastros longos?",

    users: [
      {
        target: "Perfil 01: Vendedor Interno (João, 31)",
        needs:
          "Saber para quem ligar primeiro hoje, ver o histórico de conversas na mesma tela e mandar mensagens rápidas.",
        behaviors:
          "Fala com dezenas de clientes por dia no WhatsApp e telefone; precisa de agilidade e poucos cliques.",
        painPoints:
          "Esquecer retornos importantes na correria e perder tempo preenchendo telas lentas.",
      },
      {
        target: "Perfil 02: Gestora Comercial (Renata, 38)",
        needs:
          "Enxergar o valor total em negociação, destravar propostas paradas e saber por que negócios foram perdidos.",
        behaviors:
          "Acompanha metas toda semana e ajuda a equipe a priorizar as melhores oportunidades.",
        painPoints:
          "Não saber se a equipe está perdendo vendas por preço, prazo ou concorrente.",
      },
      {
        target: "Perfil 03: Cliente Comprador B2B (Carlos, 44)",
        needs:
          "Receber propostas claras, no prazo combinado e sem precisar repetir tudo o que já conversou.",
        behaviors:
          "Compara fornecedores com calma e valoriza atendimento organizado.",
        painPoints:
          "Vendedores que somem por dias ou mandam orçamentos confusos.",
      },
    ],

    research: {
      approach:
        "Análise da rotina de equipes comerciais B2B e estudo de ferramentas conhecidas (Pipedrive, HubSpot, Salesforce e Attio) para identificar o que ajuda e o que atrapalha o vendedor.",
      keyQuestions: [
        "O que o vendedor precisa bater o olho e entender nos primeiros 5 segundos ao abrir o CRM?",
        "Como avisar de um jeito simples que um cliente está há mais de 3 dias esperando resposta?",
        "Como ver o histórico completo de uma empresa sem perder a visão do quadro de vendas?",
      ],
      activities: [
        "Desenho do funil em 7 etapas claras, do Novo Contato ao Fechamento",
        "Criação de paleta visual limpa e descansada para uso diário",
        "Construção do protótipo interativo em React: Kanban com arrastar e soltar, painel lateral do cliente, registro de ligações e modelos de WhatsApp",
      ],
      benchmarkingNotes: [
        "Muitos CRMs pedem dezenas de campos obrigatórios logo na entrada, fazendo o vendedor abandonar o uso.",
        "Ideia central: mostrar sempre a 'Próxima Ação' no card ajuda a manter o funil em movimento.",
      ],
    },

    hypotheses: [
      {
        hypothesis: "'Próxima Ação' sempre visível no card",
        rationale:
          "Mostrar claramente 'o que fazer' e 'quando' direto no quadro ajuda a evitar clientes esquecidos.",
      },
      {
        hypothesis: "Painel lateral sem sair do funil",
        rationale:
          "Consultar conversas e mandar WhatsApp em uma gaveta lateral evita abrir várias abas e economiza tempo.",
      },
    ],

    insights: [
      {
        title: "Insight 01: O CRM precisa economizar tempo do vendedor",
        description:
          "Atalhos para registrar ligação e enviar mensagem pronta de WhatsApp fazem o sistema trabalhar a favor do vendedor, não contra ele.",
      },
      {
        title: "Insight 02: Saber por que perdeu ajuda a vender melhor",
        description:
          "Perguntar de forma simples o motivo da perda (preço, prazo, concorrente) dá dados valiosos para a empresa ajustar sua oferta.",
      },
      {
        title: "Insight 03: Visual limpo cansa menos ao longo do dia",
        description:
          "Fundo claro neutro com destaques em azul só nos botões principais deixa a leitura leve mesmo com dezenas de cards abertos.",
      },
    ],

    opportunity:
      "Criar um espaço de trabalho comercial direto ao ponto: fácil para quem vende atualizar e claro para quem gerencia acompanhar.",
    goals: [
      "Montar um painel inicial com os números principais do mês e visão do funil",
      "Criar o quadro Kanban interativo onde é possível mover negociações e ver alertas de atraso",
      "Desenhar o painel lateral do cliente com linha do tempo de conversas e tarefas",
      "Incluir modelos rápidos de WhatsApp comercial e registro simples de ligações",
    ],
    constraints: [
      "Manter a tela limpa e organizada mesmo quando há muitas negociações abertas",
      "Funcionar muito bem em telas de notebook e monitor comercial, mantendo boa leitura no celular",
    ],

    process: [
      "01. Entendimento da rotina comercial B2B",
      "02. Definição das 7 etapas do funil de vendas",
      "03. Criação dos componentes visuais limpos",
      "04. Construção do protótipo navegável em React e TypeScript",
      "05. Implementação do arrastar e soltar, motivos de perda e painel lateral",
      "06. Revisão das tarefas diárias (retornos, ligações e WhatsApp)",
    ],

    flows: {
      title: "Jornada da Venda B2B no Flow CRM",
      description:
        "Da chegada do contato até o envio da proposta e o fechamento do negócio.",
      diagramSteps: [
        "Entrada: Novo contato chega pelo site, indicação, telefone ou WhatsApp",
        "Qualificação: Entendimento do perfil da empresa e do que ela precisa",
        "Apresentação: Reunião ou demonstração da solução",
        "Proposta: Envio de valores, prazos e condições comerciais",
        "Negociação: Retornos acompanhados de perto com alerta de prazo",
        "Fechamento: Venda ganha (ou registro rápido do motivo caso não feche)",
      ],
    },

    wireframes: {
      title: "Organização da Tela Principal",
      description:
        "Menu simples à esquerda, busca rápida no topo (atalho /) e área central focada nas negociações do dia.",
      focusPoints: [
        "Card enxuto mostrando valor, chance de fechar e próxima ação",
        "Painel lateral que abre os detalhes do cliente sem tirar o funil do fundo",
        "Lista de retornos do dia separada por prioridade",
      ],
    },

    ui: {
      title: "Visual Corporativo Leve e Direto",
      description:
        "Cartões brancos bem divididos, letras fáceis de ler e cores usadas com intenção: azul para ações principais e âmbar para avisos de atraso.",
      systemHighlights: [
        "Resumo do funil mostrando quanto avança em cada etapa",
        "Colunas do Kanban somando valores automaticamente",
        "Lista de clientes com busca rápida e filtros por setor",
        "Painel lateral reunindo histórico, anotações, ligações e WhatsApp",
      ],
    },

    systemStates: [
      {
        state: "Aviso de Negócio Parado (3 Dias)",
        scenario: "A oportunidade ficou mais de 3 dias sem nenhum contato registrado.",
        solution:
          "O card ganha um aviso visível e gera uma tarefa prioritária de retorno para o vendedor.",
      },
      {
        state: "Motivo de Venda Perdida",
        scenario: "O vendedor move o card para 'Perdido'.",
        solution:
          "Uma janela rápida pede o motivo principal (Preço, Concorrente, Sem orçamento, Prazo) em apenas um clique.",
      },
      {
        state: "Abertura Direta Após Cadastrar",
        scenario: "Um novo cliente potencial acaba de ser salvo.",
        solution:
          "O sistema já abre o painel lateral desse cliente para o vendedor registrar o primeiro contato na hora.",
      },
    ],

    prototype: {
      description:
        "Protótipo navegável do Flow CRM com dados fictícios: Dashboard comercial, Quadro Kanban com arrastar e soltar, Lista de Clientes com painel lateral, modelos de WhatsApp, Tarefas e Busca rápida (/).",
      type: "Protótipo Interativo Navegável em Código",
      linkPlaceholder: "Disponível logo abaixo nesta página",
      interactionPoints: [
        "Arraste cards de vendas entre as colunas do quadro Kanban",
        "Cadastre um novo lead de teste e veja o painel lateral abrir na hora",
        "Teste o envio de mensagens comerciais prontas para WhatsApp",
        "Marque tarefas de retorno como concluídas na lista do dia",
        "Use a busca rápida (/) para achar empresas ou contatos",
      ],
    },

    validation: {
      method: "Critérios de Uso e Plano de Teste",
      description:
        "Pontos definidos para avaliar rapidez de leitura e facilidade de uso com vendedores reais.",
      findings: [
        "Avaliar se o vendedor leva menos segundos para registrar uma ligação",
        "Conferir se a 'Próxima Ação' no card deixa claro quem atender primeiro",
        "Testar se o modal de motivo de perda é rápido e não atrapalha a rotina",
      ],
    },

    solution: {
      summary:
        "O Flow CRM organiza o dia a dia comercial sem burocracia, deixando claro o que fazer agora para não perder vendas por falta de acompanhamento.",
      keyFeatures: [
        {
          title: "Quadro Kanban com Próximo Passo",
          description:
            "Visão clara das etapas com soma automática de valores e alerta de negócios parados.",
        },
        {
          title: "Painel Lateral Completo",
          description:
            "Histórico de conversas, ligação e WhatsApp na mesma tela sem perder o filtro do funil.",
        },
        {
          title: "Lista de Retornos do Dia",
          description:
            "Tarefas organizadas por urgência para manter todas as conversas em dia.",
        },
      ],
    },

    results: {
      summary:
        "Metas que este desenho busca alcançar em uma equipe comercial (estudo autoral):",
      metrics: [
        {
          label: "Negócios Parados",
          value: "Diminuir clientes esquecidos",
          type: "metric_goal",
        },
        {
          label: "Primeiro Atendimento",
          value: "Resposta em menos de 15 min",
          type: "metric_goal",
        },
        {
          label: "Aproveitamento",
          value: "Mais propostas virando venda",
          type: "metric_goal",
        },
        {
          label: "Ritmo Diário",
          value: "Mais retornos feitos no prazo",
          type: "metric_goal",
        },
      ],
    },

    learnings: [
      "Um bom CRM não pode parecer trabalho extra; ele precisa ser o atalho que facilita o dia do vendedor.",
      "Deixar o próximo passo sempre visível evita que boas oportunidades esfriem por esquecimento.",
      "Visual limpo e sem excesso de cores ajuda muito quem passa o dia inteiro olhando para o funil.",
    ],

    galleryPlaceholders: [
      {
        title: "Quadro Kanban de Vendas",
        caption: "Colunas com valores somados e próximo passo em cada negócio",
        type: "interface",
      },
      {
        title: "Painel Lateral do Cliente",
        caption: "Histórico de contatos e atalhos de WhatsApp e ligação",
        type: "interface",
      },
      {
        title: "Painel de Indicadores Comerciais",
        caption: "Resumo de vendas, metas e evolução do funil",
        type: "interface",
      },
    ],
  },

  // 04 — FRAME: Interactive Video Platform
  {
    id: "case-04",
    slug: "frame-interactive-video",
    coverImage: "/cases/frame-studio-cover.jpg",
    number: "05",
    title: "Frame: um YouTube melhorado",
    subtitle:
      "Player com o layout familiar do YouTube e funções que ele não tem: capítulos inteligentes, busca no que foi dito, notas com minuto, resumo e modo foco.",
    category: "Estudo Autoral • Vídeo",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Experiência do Player, Fluxos & Protótipo)",
    duration: "4 semanas (Conceito, Fluxos e Protótipo Interativo)",
    tags: [
      "Vídeo Interativo",
      "YouTube melhorado",
      "Player UX",
      "Notas Sincronizadas",
      "Atalhos de Teclado",
      "Estudo Autoral",
    ],
    featured: true,
    isConcept: true,
    conceptBadge: "ESTUDO AUTORAL",

    overview:
      "O Frame é um estudo de player de vídeo que mantém o layout familiar do YouTube e acrescenta o que ele não tem: capítulos inteligentes, busca no que foi dito, notas com minuto, resumo e modo foco.",
    context:
      "O YouTube é ótimo para assistir, mas ruim para usar o vídeo: achar um trecho, lembrar o que foi dito e anotar exigem arrastar a barra, abrir menus escondidos e sair do player.",
    problem:
      "Como manter o YouTube tão fácil quanto ele já é, mas útil para quem precisa achar, entender e guardar o que viu?",

    users: [
      {
        target: "Perfil 01: Estudante de Cursos Online (Felipe, 24)",
        needs:
          "Assistir aulas longas (40 min ou mais) consultando slides, códigos e links sem perder o raciocínio.",
        behaviors:
          "Prefere estudar em tela ampla e fazer anotações rápidas pelo teclado.",
        painPoints:
          "Perde o foco toda vez que precisa pausar o vídeo e caçar links na descrição.",
      },
      {
        target: "Perfil 02: Arquiteta e Pesquisadora (Marina, 36)",
        needs:
          "Achar rápido o minuto exato em que o palestrante fala sobre um material ou medida específica.",
        behaviors:
          "Usa a busca na transcrição para pular direto para a parte técnica que interessa.",
        painPoints:
          "Barras de tempo comuns não mostram onde começa cada assunto da palestra.",
      },
      {
        target: "Perfil 03: Professor e Criador de Conteúdo (Kenzo, 52)",
        needs:
          "Separar trechos importantes de vídeos com o minuto marcado e baixar um resumo organizado para seus alunos.",
        behaviors:
          "Anota observações durante o vídeo e gosta de compartilhar resumos limpos.",
        painPoints:
          "Ter que pausar e voltar o vídeo a cada poucos segundos para copiar trechos na mão.",
      },
    ],

    research: {
      approach:
        "Comparação prática de plataformas de vídeo e ensino (YouTube, Coursera, Loom e Masterclass) observando o que faz o aluno pausar, sair da tela ou desistir da aula.",
      keyQuestions: [
        "Por que tanta gente abandona aulas em vídeo antes da metade?",
        "Como mostrar um gráfico ou link citado pelo professor sem tampar o vídeo nem cortar o áudio?",
        "Como transformar a barra de tempo em um guia visual fácil de navegar?",
      ],
      activities: [
        "Levantamento dos principais momentos de distração ao estudar pelo YouTube e plataformas de curso",
        "Estudo de telas divididas (vídeo + painel de apoio lateral)",
        "Criação de atalhos simples de teclado para controlar o vídeo e anotar sem usar o mouse",
      ],
      benchmarkingNotes: [
        "YouTube: Ótimo player, mas esconde links na descrição e tira a pessoa da tela cheia para ler.",
        "Coursera: Tem boa transcrição, mas costuma separar o vídeo das anotações.",
        "Loom: Rápido para recados de trabalho, mas não foi feito para organizar material de estudo.",
        "Masterclass: Visual bonito de cinema, mas pouco interativo para quem quer pesquisar termos e exportar notas.",
        "Proposta do FRAME: Vídeo limpo à esquerda + painel vivo à direita com capítulos, plantas, transcrição e notas.",
      ],
    },

    hypotheses: [
      {
        hypothesis: "Painel lateral sem pausar a aula",
        rationale:
          "Mostrar materiais citados ao lado do vídeo evita que a pessoa abra outras abas e se distraia.",
      },
      {
        hypothesis: "Barra de tempo marcada por temas",
        rationale:
          "Pequenos pontos visuais na barra ajudam a encontrar explicações importantes em segundos.",
      },
      {
        hypothesis: "Resumo de notas pronto para baixar",
        rationale:
          "Anotar direto na tela já salvando o minuto do vídeo facilita revisar a matéria depois.",
      },
    ],

    insights: [
      {
        title: "Insight 01: Sair da tela cheia quebra o foco",
        description:
          "Cada vez que o aluno minimiza a aula para procurar um arquivo externo, cresce a chance de ele se perder em outras abas.",
      },
      {
        title: "Insight 02: A barra de tempo comum esconde o conteúdo",
        description:
          "Sem marcações claras, procurar uma explicação num vídeo de 1 hora vira tentativa e erro.",
      },
      {
        title: "Insight 03: Nada deve tampar a imagem principal",
        description:
          "Gráficos, links e textos funcionam muito melhor em uma coluna ao lado do que jogados por cima do rosto de quem fala.",
      },
    ],

    opportunity:
      "Transformar o player de vídeo em uma mesa de estudo completa: o vídeo segue limpo enquanto o painel ao lado acompanha cada assunto no tempo certo.",
    goals: [
      "Criar marcadores visuais na barra de tempo para cada momento importante da aula",
      "Permitir consultar plantas, referências e links sem pausar o vídeo",
      "Incluir busca instantânea na transcrição falada",
      "Adicionar atalhos de teclado práticos e download das anotações em texto",
    ],
    constraints: [
      "O painel lateral precisa ser discreto para não cansar a vista nem roubar atenção do vídeo",
      "Garantir ótimo contraste de leitura no tema escuro do player",
    ],

    process: [
      "01. Análise de Players Atuais e Pontos de Distração",
      "02. Desenho dos Marcadores na Barra de Tempo",
      "03. Rascunhos da Tela Dividida (Desktop e Celular)",
      "04. Visual do Player e Construção do Protótipo Interativo",
      "05. Revisão de Atalhos e Critérios de Teste",
    ],

    flows: {
      title: "Como Funciona o Estudo no FRAME",
      description:
        "Do momento em que a pessoa dá play até a revisão de trechos e download das suas anotações.",
      diagramSteps: [
        "Escolha: Abertura da aula já vendo os temas marcados na barra de tempo",
        "Reprodução: Vídeo limpo rodando enquanto o painel lateral acompanha o minuto atual",
        "Consulta: Clique nos marcadores ou busca na fala para ver plantas e dados técnicos",
        "Resumo: Registro de notas com minuto automático e download em 1 clique",
      ],
    },

    wireframes: {
      title: "Divisão da Tela do Player",
      description:
        "Vídeo amplo ocupando o destaque principal e coluna lateral organizada em abas simples.",
      focusPoints: [
        "Barra de tempo com pontos clicáveis indicando conceitos e materiais extras",
        "Painel lateral com abas claras: Destaques, Capítulos, Transcrição, Conversa e Notas",
        "Atalhos de teclado fáceis de lembrar para avançar, voltar, mudar modo e anotar",
      ],
    },

    ui: {
      title: "Visual de Cinema Confortável para Ler",
      description:
        "Fundo escuro suave (#080808) que valoriza o vídeo e usa cor de destaque coral (#ff5352) apenas para guiar onde clicar.",
      systemHighlights: [
        "Tema escuro confortável para assistir aulas longas sem cansar os olhos",
        "Marcadores sincronizados com o segundo exato do vídeo",
        "Visualização detalhada de plantas e dados técnicos sem sair da aula",
      ],
    },

    systemStates: [
      {
        state: "Vídeo Sem Materiais Extras",
        scenario: "Quando um vídeo comum não tem links nem plantas cadastradas.",
        solution:
          "O painel lateral se recolhe suavemente e o vídeo ocupa a largura total da tela.",
      },
      {
        state: "Modo Cinema Focado",
        scenario: "Quando a pessoa quer apenas assistir sem ver o painel lateral.",
        solution:
          "Com 1 clique (ou tecla T), o painel lateral fecha e deixa só o vídeo em destaque.",
      },
    ],

    prototype: {
      description:
        "Protótipo interativo do player FRAME com vídeo sincronizado, pontos clicáveis na barra de tempo, busca na transcrição, inspeção de planta 3D e bloco de notas para baixar.",
      type: "Player Interativo Navegável em Código",
      linkPlaceholder: "Disponível logo abaixo nesta página",
      interactionPoints: [
        "Clique nos pontos da barra de tempo para ver o painel lateral mudar na hora",
        "Busque palavras na transcrição e pule direto para aquele trecho do vídeo",
        "Abra a visualização técnica da planta arquitetônica sem sair da tela",
        "Alterne entre a visão Desktop, Mobile e Grade de Capítulos",
        "Escreva uma nota de estudo e baixe o arquivo .md com os minutos gravados",
      ],
    },

    validation: {
      method: "Plano de Teste Comparativo de Uso",
      description:
        "Roteiro planejado para testar se estudantes acham informações mais rápido no FRAME do que num player comum.",
      findings: [
        "Testar se o usuário consegue ver um material citado sem pausar o vídeo",
        "Medir quão rápido ele encontra uma palavra específica usando a transcrição",
        "Observar se o bloco de notas integrado evita abrir aplicativos externos",
      ],
    },

    solution: {
      summary:
        "O FRAME transforma o vídeo em um ambiente prático de aprendizado: você assiste com conforto, consulta referências ao lado e sai com suas anotações prontas.",
      keyFeatures: [
        {
          title: "Pontos Interativos na Barra",
          description:
            "Mostram conceitos, medidas e arquivos extras no momento certo sem travar o vídeo.",
        },
        {
          title: "Transcrição Viva com Busca",
          description:
            "Texto acompanhando a fala em tempo real; clicou na frase, o vídeo vai para lá.",
        },
        {
          title: "Notas Prontas para Baixar",
          description:
            "Suas anotações já guardam o minuto da aula e podem ser baixadas em 1 clique.",
        },
      ],
    },

    results: {
      summary:
        "Metas que este projeto buscaria validar em testes reais com estudantes (estudo autoral):",
      metrics: [
        {
          label: "Uso do Painel Lateral",
          value: "Consultas sem pausar a aula",
          type: "metric_goal",
        },
        {
          label: "Aulas Concluídas",
          value: "Mais alunos indo até o fim",
          type: "metric_goal",
        },
        {
          label: "Revisão Rápida",
          value: "Menos tempo procurando trechos",
          type: "metric_goal",
        },
        {
          label: "Resumo Pessoal",
          value: "Notas baixadas ao fim da aula",
          type: "metric_goal",
        },
      ],
    },

    learnings: [
      "Em produtos de vídeo, recursos extras devem apoiar quem assiste em silêncio, nunca disputar atenção com a imagem.",
      "Uma barra de tempo bem marcada economiza minutos preciosos na hora de revisar uma matéria.",
      "Bons atalhos de teclado aceleram o estudo e as anotações sem precisar tirar a mão do teclado.",
    ],

    galleryPlaceholders: [
      {
        title: "Divisão da Tela do Player FRAME",
        caption: "Vídeo limpo à esquerda e painel sincronizado à direita",
        type: "architecture",
      },
      {
        title: "Player com Capítulos e Notas",
        caption: "Transcrição viva e anotações com minuto automático",
        type: "interface",
      },
    ],
  },

  // 05 — PULSE: Social Network / Consumer Product
  {
    id: "case-05",
    slug: "pulse-social-network",
    coverImage: "/cases/pulse-dark-cover.jpg",
    number: "06",
    title: "Pulse: rede social por assuntos",
    subtitle:
      "Estudo autoral de aplicativo social que organiza o conteúdo pelos temas que você gosta, sem disputa por curtidas nem feed bagunçado.",
    category: "Estudo Autoral • App Mobile & Comunidades",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Conceito, Arquitetura Mobile, UX/UI & Protótipo)",
    duration: "4 semanas (Conceito, Fluxos e 10 Telas Interativas)",
    tags: [
      "App Mobile",
      "Comunidades",
      "Arquitetura da Informação",
      "Descoberta de Conteúdo",
      "Leitura Calma",
      "Estudo Autoral",
    ],
    featured: true,
    isConcept: true,
    conceptBadge: "ESTUDO AUTORAL",

    overview:
      "O PULSE é um estudo de rede social pelo celular pensado para quem gosta de ler e conversar sobre assuntos específicos. O app separa Pessoas, Assuntos, Comunidades e Eventos em abas próprias para reduzir o ruído do feed.",
    context:
      "Nas redes sociais tradicionais, o feed mistura fofoca, anúncios e assuntos aleatórios para prender a pessoa rolando a tela. Quem procura boas conversas sobre design, tecnologia ou música acaba cansando rápido.",
    problem:
      "Como desenhar um aplicativo social agradável de ler, onde cada pessoa encontre boas conversas sobre o que gosta logo no primeiro dia?",

    users: [
      {
        target: "Perfil 01: Leitora Curiosa e Pesquisadora (Lara, 28)",
        needs:
          "Acompanhar conversas sobre Design, IA e livros com filtros simples e salvar bons textos para ler depois.",
        behaviors:
          "Prefere ler com calma, salvar referências em pastas e evitar notificações o tempo todo.",
        painPoints:
          "Feeds que misturam mil assuntos diferentes e fazem perder o que realmente importa.",
      },
      {
        target: "Perfil 02: Autor de Conteúdo Técnico (Rodrigo, 34)",
        needs:
          "Publicar textos e ideias direto para as pessoas que se interessam por aquele tema, mesmo sem ser famoso.",
        behaviors:
          "Escreve análises caprichadas e valoriza bons comentários mais do que números de curtidas.",
        painPoints:
          "Redes comuns onde um bom texto some em minutos se não tiver título apelativo.",
      },
    ],

    research: {
      approach:
        "Análise prática de aplicativos de comunidade e texto (Reddit, Substack Notes, Bluesky e X) para entender como equilibrar descoberta de assuntos com uma leitura tranquila.",
      keyQuestions: [
        "Por que tanta gente fecha redes sociais sentindo que perdeu tempo?",
        "Como separar 'Pessoas que sigo' de 'Assuntos que quero ler' deixa o uso mais leve?",
        "O que muda na conversa quando tiramos os contadores gigantes de curtidas da frente?",
      ],
      activities: [
        "Comparação de como 5 aplicativos diferentes organizam temas, comunidades e comentários",
        "Desenho de um primeiro acesso rápido onde escolher 3 temas já monta um ótimo feed",
        "Organização da navegação mobile separando Pessoas, Assuntos, Comunidades e Eventos",
      ],
      benchmarkingNotes: [
        "Reddit: Ótimas comunidades por assunto, mas visual carregado para quem está chegando.",
        "Substack Notes: Boa leitura de textos, mas difícil de achar temas se você não conhece os autores.",
        "Bluesky / Mastodon: Boas ideias abertas, mas configuração inicial confusa para muita gente.",
      ],
    },

    hypotheses: [
      {
        hypothesis: "Escolher assuntos gera valor no primeiro minuto",
        rationale:
          "Deixar a pessoa seguir temas logo ao entrar entrega um feed interessante mesmo com zero amigos adicionados.",
      },
      {
        hypothesis: "Menos foco em curtidas gera melhores respostas",
        rationale:
          "Destacar os comentários organizados em vez de números de likes incentiva conversas mais sinceras e úteis.",
      },
    ],

    insights: [
      {
        title: "Insight 01: Seguimos assuntos, não só pessoas",
        description:
          "Alguém pode adorar ler sobre arquitetura japonesa sem conhecer nenhum arquiteto famoso para seguir.",
      },
      {
        title: "Insight 02: Escolher o tema ao postar organiza tudo",
        description:
          "Pedir para marcar o assunto antes de publicar leva o texto direto para a comunidade certa.",
      },
    ],

    opportunity:
      "Criar um aplicativo social mais calmo e bem organizado, onde o alcance vem da qualidade do assunto e não de gritar mais alto.",
    goals: [
      "Criar uma tela inicial rápida para escolher interesses em menos de 1 minuto",
      "Organizar o topo do app para alternar fácil entre Pessoas, Assuntos e Comunidades",
      "Desenhar todos os estados reais do app (carregando, sem resultados, erro e pastas salvas)",
    ],
    constraints: [
      "No celular, o primeiro acesso precisa ser muito rápido para a pessoa não desistir",
      "Manter visual limpo e confortável para leitura de textos mais longos",
    ],

    process: [
      "01. Definição do Problema e Comparação de Apps",
      "02. Criação dos Perfis de Uso (Quem Lê e Quem Escreve)",
      "03. Organização das Abas e Comunidades",
      "04. Rascunhos das Telas Mobile",
      "05. Design Final das 10 Telas e Simulador Interativo",
    ],

    flows: {
      title: "Caminho do Usuário no Aplicativo",
      description:
        "Desde a escolha dos primeiros temas no cadastro até a leitura tranquila e participação nas comunidades.",
      diagramSteps: [
        "Entrada: Escolha rápida de assuntos favoritos e sugestão de comunidades",
        "Exploração: Alternância simples no topo entre 'Todos', 'Assuntos' e 'Comunidades'",
        "Leitura: Textos limpos, conversas organizadas por resposta e botão de salvar na pasta",
        "Publicação: Escrita simples escolhendo em qual tema ou comunidade postar",
      ],
    },

    wireframes: {
      title: "Rascunhos das Telas no Celular",
      description:
        "Testes de espaço para garantir que filtros, textos e botões fiquem confortáveis ao toque.",
      focusPoints: [
        "Filtros por assunto fixos no topo para mudar de tema com um toque",
        "Nome da comunidade sempre claro no alto de cada publicação",
        "Visual limpo sem fileiras de números disputando atenção",
      ],
    },

    ui: {
      title: "Visual Editorial Limpo para Leitura",
      description:
        "Contraste bem definido, boa tipografia e divisões sutis pensadas para quem gosta de ler no celular sem poluição visual.",
      systemHighlights: [
        "Espaçamento confortável e letras fáceis de ler em telas pequenas",
        "Foco nas respostas da conversa em vez de contadores de vaidade",
        "Conjunto completo de 10 telas mobile interativas",
      ],
    },

    systemStates: [
      {
        state: "Tema Ainda Sem Publicações",
        scenario: "Quando a pessoa filtra um assunto específico que ainda não tem posts hoje.",
        solution:
          "A tela avisa com clareza e sugere assuntos parecidos ou convida a começar a conversa.",
      },
      {
        state: "Carregando Conteúdo",
        scenario: "Enquanto os novos textos estão abrindo na conexão móvel.",
        solution:
          "Blocos suaves mantêm o formato exato dos cards para a tela não pular quando carregar.",
      },
    ],

    prototype: {
      description:
        "Simulador interativo do app PULSE com 10 telas navegáveis (Feed, Descoberta, Comunidade, Conversa, Novo Post, Primeiro Acesso, Avisos, Salvos, Perfil e Estados de Erro), além de visão lado a lado das telas.",
      type: "Simulador Mobile Interativo & Galeria de 10 Telas",
      linkPlaceholder: "Disponível logo abaixo nesta página",
      interactionPoints: [
        "Alterne entre o Simulador Navegável, Alta Resolução e Visão Geral das 10 Telas",
        "Navegue pelas 10 telas do aplicativo clicando nos botões e abas",
        "Veja os detalhes de como foram pensados o Card de Leitura e a Tela de Novo Post",
        "Confira o mapa visual ligando Pessoas, Comunidades, Assuntos e Eventos",
        "Acompanhe a rotina dos dois perfis: quem lê com calma e quem publica textos",
        "Compare o modelo de rede comum com a proposta mais tranquila do PULSE",
      ],
    },

    validation: {
      method: "Plano de Teste de Uso no Celular",
      description:
        "Roteiro planejado para testar se novos usuários entendem a divisão por assuntos sem precisar de explicação.",
      findings: [
        "Verificar se a pessoa acha uma comunidade do seu interesse em até 3 toques",
        "Observar se o filtro no topo fica claro logo no primeiro uso",
      ],
    },

    solution: {
      summary:
        "O PULSE propõe uma rede social mais humana e organizada, onde boas ideias encontram leitores interessados pelo assunto, sem depender do barulho.",
      keyFeatures: [
        {
          title: "Feed Organizado por Assuntos",
          description:
            "Você escolhe sobre qual tema quer ler naquele momento, sem mistura aleatória.",
        },
        {
          title: "Publicação Direto na Comunidade",
          description:
            "Textos marcados por tema chegam às pessoas certas mesmo para quem tem poucos seguidores.",
        },
      ],
    },

    results: {
      summary:
        "Como este é um estudo autoral, não inventei números falsos. Abaixo estão os indicadores que eu mediria para testar o produto na vida real:",
      metrics: [
        {
          label: "Bom Começo",
          value: "% que escolhe temas no Dia 1",
          type: "metric_goal",
        },
        {
          label: "Hábito Saudável",
          value: "Retorno semanal espontâneo",
          type: "metric_goal",
        },
        {
          label: "Qualidade de Troca",
          value: "Proporção de boas respostas",
          type: "metric_goal",
        },
      ],
      metricsFramework: [
        {
          pillar: "Primeiro Uso Simples",
          indicator:
            "Quantas pessoas escolhem seus temas iniciais e salvam pelo menos um post no primeiro dia.",
          rationale: "Mostra se o app realmente entrega conteúdo útil logo de cara.",
        },
        {
          pillar: "Retorno sem Apelação",
          indicator: "Pessoas que voltam na semana seguinte sem depender de notificações insistentes.",
          rationale: "Mostra que o conteúdo vale a pena por conta própria.",
        },
      ],
    },

    learnings: [
      "Criar um app social sem depender de polêmicas exige uma organização de temas muito clara e fácil de tocar.",
      "Um visual limpo e focado no texto deixa a leitura no celular muito menos cansativa.",
    ],

    galleryPlaceholders: [
      {
        title: "Organização de Assuntos e Comunidades",
        caption: "Mapa simples conectando temas, comunidades e leitores",
        type: "architecture",
      },
      {
        title: "10 Telas Principais do Aplicativo",
        caption: "Fluxo completo desde o primeiro acesso até a leitura e publicação",
        type: "interface",
      },
    ],
  },
];
