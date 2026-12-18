"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CaseStudy } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

interface AuthorialDossierData {
  badge: string;
  title: string;
  subtitle: string;
  overview: string;
  businessContext: string;
  roleResponsibilities: string[];
  asIsSteps: string[];
  toBeSteps: string[];
  decisions: {
    title: string;
    problem: string;
    alternatives: string;
    decision: string;
    outcome: string;
  }[];
  qaCriteria: string[];
}

const DOSSIER_BY_SLUG: Record<
  string,
  { pt: AuthorialDossierData; en: AuthorialDossierData }
> = {
  "supplyhub-procurement-b2b": {
    pt: {
      badge: "02 • ESTUDO AUTORAL B2B • COMPRAS, COTAÇÕES & APROVAÇÃO",
      title: "SUPPLYHUB: Plataforma B2B de Cotações, Comparação de Fornecedores e Aprovação",
      subtitle:
        "Estudo autoral de Product Design para organizar o ciclo de compras entre empresas: pedido interno, comparação justa de fornecedores (preço + impostos + frete) e aprovação por limite de valor.",
      overview:
        "O SUPPLYHUB foi pensado para resolver a bagunça das compras corporativas feitas por e-mail e planilhas soltas. Nesses cenários, impostos e frete ficam escondidos e atrasam a decisão de compra.",
      businessContext:
        "Nas compras entre empresas, o menor preço por unidade nem sempre é o mais barato no final. O comprador precisa comparar de 3 a 5 fornecedores ao mesmo tempo olhando impostos, frete, prazo de entrega e histórico de confiança.",
      roleResponsibilities: [
        "Mapeamento da rotina completa de compras B2B, do pedido inicial à emissão da ordem",
        "Organização da tabela comparativa de propostas com soma automática do custo final",
        "Desenho das regras de aprovação por valor (Comprador → Gerente → Diretor)",
        "Criação do Design System para tabelas densas e protótipo interativo em React e TypeScript",
        "Definição de permissões por perfil e critérios de teste funcional (QA)",
      ],
      asIsSteps: [
        "1. Pedido recebido por e-mail ou planilha sem padrão claro do item",
        "2. Envio manual de cotações e retorno em PDFs diferentes para cada fornecedor",
        "3. Montagem manual em planilha, com risco de erro ao somar impostos e frete",
        "4. Aprovação informal por mensagem, sem histórico claro do motivo da escolha",
      ],
      toBeSteps: [
        "1. Pedido padronizado com código do item, quantidade, setor e urgência",
        "2. Tabela comparativa que soma sozinha o custo final, o prazo e a nota do fornecedor",
        "3. Destaque visual da melhor proposta para facilitar a negociação",
        "4. Envio automático para o aprovador certo conforme o valor da compra",
      ],
      decisions: [
        {
          title: "Decisão 01: Tabela Comparativa de Custo Final vs. Lista Simples de Preços",
          problem:
            "Tabelas que mostram só o preço unitário levam o comprador a escolher ofertas com frete caro ou impostos fora da conta.",
          alternatives:
            "Testei separar cada fornecedor em uma aba diferente ou colocar todos lado a lado somando preço, impostos e frete.",
          decision:
            "Escolhi a tabela lado a lado com cálculo automático do custo final e selos claros para Melhor Custo, Menor Prazo e Maior Confiança.",
          outcome:
            "Objetivo: permitir comparar fornecedores na própria tela sem precisar exportar para o Excel.",
        },
        {
          title: "Decisão 02: Aprovação por Limite de Valor Direto na Cotação",
          problem:
            "Compras acima do limite do comprador travavam porque o diretor recebia o pedido sem ver as outras opções cotadas.",
          alternatives:
            "Avaliei mandar apenas um aviso simples de aprovação ou enviar junto o resumo da economia e o comparativo.",
          decision:
            "Integrei a regra de alçada (Comprador, Gerente e Diretor) ao fechamento da cotação, exigindo justificativa quando uma opção mais cara é escolhida por urgência.",
          outcome:
            "Para dar contexto a quem aprova e liberar pedidos urgentes com menos idas e vindas.",
        },
        {
          title: "Decisão 03: Permissões Separadas por Perfil (Comprador, Gestor e Fornecedor)",
          problem:
            "Várias pessoas usam a mesma cotação, mas um fornecedor nunca pode ver o preço do concorrente nem dados internos.",
          alternatives:
            "Avaliei criar telas totalmente separadas ou usar uma estrutura única que adapta os dados conforme o perfil logado.",
          decision:
            "Defini uma tabela clara de permissões mostrando o que cada perfil pode ver, editar ou aprovar em cada etapa.",
          outcome:
            "Garante que cada perfil acesse apenas os dados e ações da sua função.",
        },
      ],
      qaCriteria: [
        "A tabela deve somar preço unitário, impostos e frete antes de apontar a proposta mais barata.",
        "Se o comprador escolher uma proposta mais cara (por prazo menor, por exemplo), o sistema deve pedir uma justificativa.",
        "Compras acima do limite do comprador devem mudar automaticamente para 'Aguardando Aprovação da Gerência'.",
      ],
    },
    en: {
      badge: "02 • B2B INDEPENDENT STUDY • PROCUREMENT, QUOTES & APPROVALS",
      title: "SUPPLYHUB: B2B Platform for Quotes, Supplier Comparison & Approvals",
      subtitle:
        "Independent Product Design study organizing corporate purchasing: internal requests, fair supplier comparison (price + taxes + shipping), and value-based approvals.",
      overview:
        "SUPPLYHUB solves the mess of B2B purchasing done over email and spreadsheets, where hidden taxes and shipping costs slow down buying decisions.",
      businessContext:
        "In corporate buying, the lowest unit price isn't always the best deal. Buyers need to compare 3 to 5 suppliers side by side across taxes, shipping, delivery dates, and reliability.",
      roleResponsibilities: [
        "Mapping the full B2B buying workflow, from request to purchase order",
        "Information architecture for the side-by-side total cost comparison table",
        "Value-based approval flow design (Buyer → Manager → Director)",
        "Clean table Design System and interactive React/TypeScript prototype",
        "Role permissions setup and functional QA checks",
      ],
      asIsSteps: [
        "1. Unstructured item request received by email or spreadsheet",
        "2. Manual quote requests and PDF replies in different formats",
        "3. Manual spreadsheet math prone to tax and shipping mistakes",
        "4. Informal chat approvals with no clear history",
      ],
      toBeSteps: [
        "1. Standardized item request with code, quantity, cost center, and urgency",
        "2. Comparison table automatically adding up final cost, delivery time, and supplier score",
        "3. Clear visual highlight on the best offer to support negotiation",
        "4. Automatic routing to the right approver based on order value",
      ],
      decisions: [
        {
          title: "Decision 01: Side-by-Side Final Cost Table vs. Simple Price List",
          problem:
            "Unit-price lists mislead buyers when shipping or taxes vary across suppliers.",
          alternatives:
            "Compared separate supplier tabs against one side-by-side table breaking down base price + taxes + shipping.",
          decision:
            "Chose the side-by-side table with automatic final cost calculation and clear tags for Best Cost, Fastest Delivery, and Top Score.",
          outcome:
            "Goal: let buyers compare offers right on screen without exporting spreadsheets.",
        },
        {
          title: "Decision 02: Value-Limit Approval Built Into the Quote",
          problem:
            "High-value orders stalled because directors lacked comparison context.",
          alternatives:
            "Compared plain approval alerts against attaching the savings summary and mandatory exception notes.",
          decision:
            "Connected approval limits directly to quote closing, requiring a short note whenever a pricier option is picked for faster delivery.",
          outcome:
            "Goal: give leaders clear context and speed up approvals.",
        },
        {
          title: "Decision 03: Clear Role Permissions (Buyer, Manager, Supplier)",
          problem:
            "Different roles work on the same quote, but suppliers cannot see competitor bids.",
          alternatives:
            "Compared separate apps against a single role-aware workflow.",
          decision:
            "Defined clear view, edit, and approval rules for every role at each stage.",
          outcome:
            "Keeps each role limited to its own data and actions.",
        },
      ],
      qaCriteria: [
        "The comparison table must add unit price, taxes, and shipping before ranking the best offer.",
        "Picking a higher-cost offer must require a short justification note.",
        "Orders above the buyer's limit must move to 'Waiting for Manager Approval'.",
      ],
    },
  },
  "flow-crm-b2b": {
    pt: {
      badge: "03 • ESTUDO AUTORAL CRM • FUNIL DE VENDAS & ROTINA COMERCIAL",
      title: "FLOW CRM: Gestão de Oportunidades, Funil de Vendas e Produtividade B2B",
      subtitle:
        "Estudo autoral de CRM focado em vendas consultivas: quadro visual do funil, próximo passo sempre visível, aviso de negociações paradas e histórico completo sem sair da tela.",
      overview:
        "O FLOW CRM foi criado para times comerciais B2B que sofrem com negociações esquecidas no funil, falta de retorno no prazo e conversas espalhadas entre WhatsApp, ligações e planilhas.",
      businessContext:
        "Em vendas entre empresas, uma negociação passa por várias conversas até fechar. Quando o CRM parece só um formulário chato de cobrança, o vendedor para de atualizar e a empresa perde o controle das vendas.",
      roleResponsibilities: [
        "Análise dos principais gargalos na rotina de vendas B2B e estudo de CRMs do mercado",
        "Organização do funil em 7 etapas (Kanban) e do painel lateral do cliente",
        "Criação de alertas práticos: Próximo Passo no card, aviso de 3 dias sem contato e motivo de perda",
        "Construção do visual limpo e do protótipo navegável em React e TypeScript",
        "Definição dos estados de tela e cenários de teste funcional (QA)",
      ],
      asIsSteps: [
        "1. Vendedor divide o dia entre planilhas, abas de WhatsApp e recados no papel",
        "2. Negociações ficam paradas por dias sem ninguém lembrar qual era o próximo passo",
        "3. Para ver o histórico de um cliente, é preciso sair do funil e perder o filtro aberto",
        "4. Vendas perdidas são fechadas sem motivo registrado, deixando a gestão no escuro",
      ],
      toBeSteps: [
        "1. Quadro do funil mostra logo de cara valores, chances de ganho e negócios sem contato há mais de 3 dias",
        "2. Todo card destaca qual é a 'Próxima Ação' e abre o resumo do cliente na lateral",
        "3. Registro rápido de ligação, mensagem pronta de WhatsApp e tarefa concluída no mesmo lugar",
        "4. Ao marcar uma venda como perdida, uma janela rápida registra o motivo em 1 clique",
      ],
      decisions: [
        {
          title: "Decisão 01: 'Próxima Ação' Visível + Alerta de Atraso no Card",
          problem:
            "Cards comuns mostram só o nome da empresa e o valor, escondendo quem precisa de retorno hoje.",
          alternatives:
            "Avaliei deixar os cards bem curtos ou incluir o próximo passo e um aviso quando passar de 3 dias sem contato.",
          decision:
            "Mantive o card equilibrado com a 'Próxima Ação' visível e um selo claro de atenção para negócios parados.",
          outcome:
            "Objetivo: ajudar o vendedor a bater o olho pela manhã e saber por onde começar.",
        },
        {
          title: "Decisão 02: Painel Lateral do Cliente vs. Abrir Outra Página",
          problem:
            "Abrir uma nova página para cada cliente fazia o vendedor perder a posição e os filtros do quadro de vendas.",
          alternatives:
            "Comparei abrir uma tela inteira do cliente ou deslizar um painel lateral por cima do funil.",
          decision:
            "Criei o painel lateral mantendo o funil visível ao fundo e reunindo histórico, tarefas, WhatsApp e ligações.",
          outcome:
            "Objetivo: diminuir trocas de tela e economizar cliques durante a rotina de contatos.",
        },
        {
          title: "Decisão 03: Escolha Rápida do Motivo de Perda",
          problem:
            "Os gestores não sabiam se estavam perdendo vendas por preço, prazo, concorrente ou falta de recurso.",
          alternatives:
            "Avaliei deixar um campo de texto opcional ou abrir opções prontas rápidas ao mover para 'Perdido'.",
          decision:
            "Usei uma janela simples com motivos diretos para marcar em segundos, gerando relatórios úteis sem tomar tempo.",
          outcome:
            "Objetivo: transformar vendas perdidas em aprendizado claro para ajustar preços e produto.",
        },
      ],
      qaCriteria: [
        "Arrastar um card de etapa deve atualizar na hora a soma de valores da coluna.",
        "Negociações sem registro há mais de 3 dias devem mostrar o aviso de atenção.",
        "Salvar um novo cliente deve validar os dados básicos e já abrir o painel lateral para o primeiro contato.",
      ],
    },
    en: {
      badge: "03 • CRM INDEPENDENT STUDY • B2B SALES FUNNEL & PRODUCTIVITY",
      title: "FLOW CRM: Opportunity Management, Sales Funnel & B2B Productivity",
      subtitle:
        "Independent B2B CRM study built for consultative sales: visual pipeline board, clear next steps, idle-deal alerts, and full client history without leaving the screen.",
      overview:
        "FLOW CRM helps B2B sales teams avoid forgotten follow-ups, stalled deals, and scattered notes across WhatsApp, calls, and spreadsheets.",
      businessContext:
        "B2B deals take multiple conversations to close. When a CRM feels like slow paperwork, reps stop updating it and sales forecasts break down.",
      roleResponsibilities: [
        "Analysis of daily B2B sales bottlenecks and CRM benchmarking",
        "7-stage Kanban board and slide-over client panel design",
        "Practical productivity cues: visible Next Action, 3-day idle alert, and quick loss reasons",
        "Clean UI system and interactive React/TypeScript sandbox",
        "Screen state rules and QA validation checks",
      ],
      asIsSteps: [
        "1. Rep juggles spreadsheets, WhatsApp tabs, and sticky notes",
        "2. Deals sit idle for days with no clear next step",
        "3. Checking client history forces leaving the board and losing active filters",
        "4. Lost deals close with no reason logged",
      ],
      toBeSteps: [
        "1. Pipeline board highlights deal values and 3-day idle warnings right away",
        "2. Every card shows the 'Next Action' and opens the side panel inline",
        "3. Quick call logs, WhatsApp templates, and task checkboxes in one place",
        "4. Moving a deal to Lost captures the reason in one quick click",
      ],
      decisions: [
        {
          title: "Decision 01: Visible 'Next Action' + Idle Alert on Cards",
          problem:
            "Plain cards show only company name and value, hiding which deals need action today.",
          alternatives:
            "Compared minimal cards against cards showing Next Action and a 3-day idle warning.",
          decision:
            "Used balanced cards with an explicit Next Action and clear idle-deal badge.",
          outcome:
            "Goal: help reps prioritize their day at a glance.",
        },
        {
          title: "Decision 02: Slide-Over Client Panel vs. New Page",
          problem:
            "Opening a full page per lead broke pipeline scanning flow.",
          alternatives:
            "Compared separate lead pages against a slide-over client panel.",
          decision:
            "Built a slide-over panel that keeps the board behind it while grouping history, calls, and WhatsApp templates.",
          outcome:
            "Goal: cut screen switching during follow-up blocks.",
        },
        {
          title: "Decision 03: Quick Loss-Reason Picker",
          problem:
            "Managers couldn't tell if deals were lost on price, timing, or competition.",
          alternatives:
            "Compared optional text notes against a quick category picker when marking a deal Lost.",
          decision:
            "Added a lightweight picker with clear categories so reps log reasons in seconds.",
          outcome:
            "Goal: turn lost deals into practical pricing and product insights.",
        },
      ],
      qaCriteria: [
        "Moving a card across columns must immediately update stage totals.",
        "Deals with no activity for over 3 days must show the attention badge.",
        "Saving a new lead must validate basic fields and open the side panel right away.",
      ],
    },
  },
  "frame-interactive-video": {
    pt: {
      badge: "04 • ESTUDO AUTORAL • VÍDEO INTERATIVO & AMBIENTE DE ESTUDO",
      title: "FRAME: Player de Vídeo Interativo com Capítulos Visuais e Notas Sincronizadas",
      subtitle:
        "Estudo autoral que transforma vídeos de estudo e aulas técnicas em um espaço prático: materiais de apoio, busca na fala e anotações funcionam ao lado do vídeo sem precisar pausar.",
      overview:
        "O FRAME resolve um incômodo comum de quem estuda por vídeo: toda vez que o professor cita um gráfico, link ou planta, a pessoa precisa pausar a aula, sair da tela cheia e procurar na descrição.",
      businessContext:
        "Em cursos técnicos e aulas longas, o aluno perde o foco facilmente quando precisa abrir várias abas externas para consultar materiais ou anotar o minuto exato de uma explicação.",
      roleResponsibilities: [
        "Análise de players de vídeo e plataformas de ensino (YouTube, Coursera, Loom e Masterclass)",
        "Organização da tela dividida: vídeo principal + painel lateral sincronizado",
        "Desenho da barra de tempo marcada por assuntos para achar trechos rápido",
        "Protótipo funcional com atalhos de teclado e bloco de notas pronto para baixar",
      ],
      asIsSteps: [
        "1. Pessoa assiste a uma aula longa em um player comum",
        "2. Apresentador comenta sobre uma planta, código ou link de apoio",
        "3. Aluno pausa o vídeo e sai da tela cheia para caçar o link na descrição",
        "4. Acaba se distraindo em outras abas e anota os minutos manualmente",
      ],
      toBeSteps: [
        "1. Vídeo roda normalmente com uma barra de tempo marcada nos pontos importantes",
        "2. Painel lateral mostra plantas, links e a transcrição no segundo exato da fala",
        "3. Anotações salvam o minuto do vídeo sozinhas, sem precisar pausar a aula",
        "4. Ao terminar, basta 1 clique para baixar o resumo completo das notas",
      ],
      decisions: [
        {
          title: "Decisão 01: Painel de Apoio ao Lado do Vídeo vs. Janelas por Cima da Imagem",
          problem:
            "Avisos e cards jogados por cima do vídeo tampam o apresentador e obrigam a pausar toda hora.",
          alternatives:
            "Testei mostrar cartões flutuando sobre o vídeo ou criar um painel fixo ao lado da imagem.",
          decision:
            "Escolhi o painel lateral sincronizado, deixando a imagem limpa enquanto gráficos e textos aparecem ao lado.",
          outcome:
            "Objetivo: consultar materiais de apoio sem cortar o ritmo da explicação.",
        },
        {
          title: "Decisão 02: Barra de Tempo Marcada por Assuntos vs. Barra Comum",
          problem:
            "Barras de vídeo comuns mostram só os minutos corridos, sem indicar onde cada tema começa.",
          alternatives:
            "Avaliei deixar uma lista de capítulos escondida embaixo do vídeo ou marcar os pontos direto na barra.",
          decision:
            "Desenhei marcadores visuais direto na barra de tempo com prévia rápida do assunto ao passar o mouse.",
          outcome:
            "Objetivo: ajudar quem estuda a revisar e voltar ao ponto certo em segundos.",
        },
      ],
      qaCriteria: [
        "Clicar em um marcador da barra ou frase da transcrição deve levar o vídeo e o painel lateral para aquele exato momento.",
        "Salvar uma anotação deve gravar junto o minuto atual do vídeo automaticamente.",
      ],
    },
    en: {
      badge: "04 • INDEPENDENT STUDY • INTERACTIVE VIDEO & STUDY PLAYER",
      title: "FRAME: Interactive Video Player with Visual Chapters & Synced Notes",
      subtitle:
        "Independent study turning technical lectures into an active study space: reference files, transcript search, and notes work right beside the video without pausing.",
      overview:
        "FRAME fixes a common headache when learning from video: whenever a speaker mentions a diagram or link, viewers have to pause, exit fullscreen, and dig through the description.",
      businessContext:
        "In technical courses, learners lose focus fast when forced to jump across browser tabs to check materials or write down timestamps.",
      roleResponsibilities: [
        "Review of video players and learning platforms",
        "Split-screen layout design (clean video + synced side panel)",
        "Topic-marked timeline bar for fast review",
        "Interactive prototype with keyboard shortcuts and downloadable notes",
      ],
      asIsSteps: [
        "1. Viewer watches a long lecture in a standard player",
        "2. Speaker mentions a blueprint or external link",
        "3. Viewer pauses and exits fullscreen to hunt for links below",
        "4. Loses focus across extra tabs and types timestamps by hand",
      ],
      toBeSteps: [
        "1. Continuous playback with key moments marked right on the timeline",
        "2. Side panel syncs diagrams, links, and transcript to the exact second",
        "3. Notes automatically save the current video timestamp without pausing",
        "4. One-click download of the full study summary",
      ],
      decisions: [
        {
          title: "Decision 01: Side Reference Panel vs. Popups Over the Video",
          problem:
            "Popups over the video block the speaker and force constant pauses.",
          alternatives:
            "Compared floating cards on the video against a dedicated side panel.",
          decision:
            "Chose the synced side panel so the video stays clean while references appear right next to it.",
          outcome:
            "Goal: let viewers check references without losing the thread of the talk.",
        },
        {
          title: "Decision 02: Topic-Marked Timeline vs. Plain Progress Bar",
          problem:
            "Plain progress bars don't show where specific topics start or end.",
          alternatives:
            "Compared chapter lists hidden below the video against visual markers right on the bar.",
          decision:
            "Placed clear markers on the timeline with instant topic previews.",
          outcome:
            "Goal: make reviewing and finding specific explanations fast.",
        },
      ],
      qaCriteria: [
        "Clicking a timeline marker or transcript line must sync both video and side panel to that timestamp.",
        "Adding a note must automatically attach the current video time.",
      ],
    },
  },
  "pulse-social-network": {
    pt: {
      badge: "05 • ESTUDO AUTORAL • APLICATIVO MOBILE & COMUNIDADES",
      title: "PULSE: Rede Social Mobile Focada em Assuntos, Comunidades e Leitura Calma",
      subtitle:
        "Estudo autoral de aplicativo mobile que organiza conversas por temas de interesse, tira o foco da disputa por curtidas e ajuda novos usuários desde o primeiro acesso.",
      overview:
        "O PULSE explora como organizar um app social em torno de temas e comunidades (Pessoas, Assuntos, Comunidades e Eventos), valorizando boas conversas em vez de um feed bagunçado.",
      businessContext:
        "Em redes sociais comuns, quem acaba de criar conta encontra um feed vazio ou cheio de posts aleatórios porque ainda não segue ninguém. Aqui, a pessoa escolhe os temas que gosta e já recebe boas discussões.",
      roleResponsibilities: [
        "Comparação de como diferentes redes organizam feeds, comunidades e comentários",
        "Arquitetura de navegação mobile e tela inicial de escolha de interesses",
        "Design visual limpo das telas de leitura, publicação, comunidades e estados vazios",
      ],
      asIsSteps: [
        "1. Novo usuário cria conta em uma rede social comum",
        "2. Dá de cara com um feed vazio ou cheio de assuntos que não têm a ver com ele",
        "3. Textos bem escritos somem rápido se o autor não tiver milhares de seguidores",
      ],
      toBeSteps: [
        "1. Logo na entrada, a pessoa escolhe os assuntos e comunidades que quer acompanhar",
        "2. Topo do app separa com clareza Pessoas, Assuntos, Comunidades e Eventos",
        "3. Cada publicação vai direto para a comunidade daquele tema, chegando a quem tem interesse",
      ],
      decisions: [
        {
          title: "Decisão 01: Navegação Separada por Assuntos e Comunidades vs. Feed Único",
          problem:
            "Feeds únicos misturam piadas rápidas, notícias soltas e conversas profundas no mesmo lugar.",
          alternatives:
            "Avaliei usar um feed único com filtros escondidos ou deixar abas claras no topo para cada tipo de leitura.",
          decision:
            "Deixei abas diretas no topo (Pessoas, Assuntos e Comunidades) para cada um escolher o que quer ler na hora.",
          outcome:
            "Objetivo: facilitar a descoberta de temas e entregar conteúdo útil logo no primeiro dia.",
        },
        {
          title: "Decisão 02: Destaque para Boas Respostas vs. Números de Curtidas",
          problem:
            "Contadores gigantes de curtidas incentivam frases de efeito em vez de conversas úteis.",
          alternatives:
            "Comparei a barra tradicional cheia de números com um visual focado nas respostas organizadas por conversa.",
          decision:
            "Dei destaque para a leitura confortável do texto e para os fios de conversa bem organizados.",
          outcome:
            "Objetivo: incentivar uma leitura mais tranquila e trocas de ideias com mais conteúdo.",
        },
      ],
      qaCriteria: [
        "O primeiro acesso deve pedir a escolha mínima de temas antes de montar o feed inicial.",
        "Trocar de aba no topo deve manter o ponto da leitura onde a pessoa parou em cada comunidade.",
      ],
    },
    en: {
      badge: "05 • INDEPENDENT STUDY • MOBILE APP & COMMUNITIES",
      title: "PULSE: Mobile Social App Focused on Topics, Communities & Calm Reading",
      subtitle:
        "Independent mobile app study organizing conversations around shared interests, stepping away from like-chasing, and giving new users relevant content from day one.",
      overview:
        "PULSE explores how to organize a mobile social app around topics and communities (People, Topics, Communities, Events), putting clear discussion ahead of noisy feeds.",
      businessContext:
        "On follower-based apps, new users face empty or random feeds until they follow dozens of accounts. Choosing topics upfront solves that first-day gap.",
      roleResponsibilities: [
        "Comparison of how social platforms organize feeds, topics, and threads",
        "Mobile navigation structure and topic-first onboarding flow",
        "Clean mobile UI covering reading, posting, communities, and empty states",
      ],
      asIsSteps: [
        "1. New user signs up on a typical social app",
        "2. Sees an empty or random feed before building a follower list",
        "3. Thoughtful posts disappear unless the author already has a big audience",
      ],
      toBeSteps: [
        "1. Onboarding lets users pick topics and communities right away",
        "2. Top navigation clearly separates People, Topics, Communities, and Events",
        "3. Posts tagged to a community reach people who actually follow that subject",
      ],
      decisions: [
        {
          title: "Decision 01: Clear Topic & Community Tabs vs. One Mixed Feed",
          problem:
            "Single feeds mix quick jokes and deep technical threads together.",
          alternatives:
            "Compared a single feed with hidden filters against clear top tabs.",
          decision:
            "Used direct top tabs (People, Topics, Communities) so readers choose what they want to browse.",
          outcome:
            "Goal: make topic discovery simple from the very first session.",
        },
        {
          title: "Decision 02: Organized Reply Threads vs. Big Like Counters",
          problem:
            "Loud like counters reward hot takes over helpful replies.",
          alternatives:
            "Compared standard counter bars against clean, nested reply threads.",
          decision:
            "Focused the layout on comfortable reading and easy-to-follow reply threads.",
          outcome:
            "Goal: encourage calm reading and meaningful conversations.",
        },
      ],
      qaCriteria: [
        "Onboarding must require picking a minimum set of topics before building the first feed.",
        "Switching top tabs must keep the user's reading position in each tab.",
      ],
    },
  },
};

interface AuthorialCaseExecutiveDossierProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

export default function AuthorialCaseExecutiveDossier({
  caseStudy,
  nextCase,
  prevCase,
}: AuthorialCaseExecutiveDossierProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const data = DOSSIER_BY_SLUG[caseStudy.slug]?.[locale];

  if (!data) return null;

  return (
    <section
      aria-label={
        isEn
          ? "Executive Product Design Summary"
          : "Resumo do Projeto de Product Design"
      }
      className="bg-[#0B100E] text-[#F2F5F3] border-b-2 border-[#2BB894] font-sans antialiased"
    >
      {/* Top Editorial Breadcrumb */}
      <div className="border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-12 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#8C9C95]">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#BCC8C2] hover:text-[#3DDBB0] font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? "Back to projects" : "Voltar para projetos"}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-[#0F2A22] text-[#3DDBB0] border border-[#2BB894]/30 font-semibold rounded-sm">
              {isEn
                ? "INDEPENDENT STUDY • DEMO DATA"
                : "ESTUDO AUTORAL • DADOS FICTÍCIOS"}
            </span>
            <Link
              href={`/work/${prevCase.slug}`}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] text-[#BCC8C2] rounded-sm"
            >
              <span>← [{prevCase.number}]</span>
            </Link>
            <Link
              href={`/work/${nextCase.slug}`}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] text-[#BCC8C2] rounded-sm"
            >
              <span>[{nextCase.number}] →</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 space-y-12">
        {/* Title & Executive Overview */}
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0F2A22] border border-[#2BB894]/25 text-xs font-mono text-[#3DDBB0] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{data.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F5F3] leading-[1.1]">
            {data.title}
          </h1>

          <p className="text-base sm:text-lg text-[#BCC8C2] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Authorial Transparency Notice */}
        <div className="p-4 sm:p-5 rounded-sm bg-[#121A17] border border-[#24302B] border-l-4 border-l-[#2BB894] flex items-start gap-3 text-xs text-[#BCC8C2] shadow-2xs">
          <ShieldCheck className="w-5 h-5 text-[#3DDBB0] shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <strong className="font-mono uppercase tracking-wider text-[#F2F5F3] block">
              {isEn
                ? "Project Note: Independent Product Design Study"
                : "Sobre este Projeto: Estudo Autoral de Product Design"}
            </strong>
            <p>
              {isEn
                ? "This is an independent study built with fictional data to show how I structure flows, screens, Design Systems, and interactive React prototypes. Numbers below represent design goals and test criteria, not live company data."
                : "Este é um estudo autoral criado com dados fictícios para mostrar na prática como organizo fluxos, telas, Design System e protótipos navegáveis em código. Os indicadores citados são metas de desenho e critérios de teste, sem inventar números reais."}
            </p>
          </div>
        </div>

        {/* Context & My Role Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 bg-[#121A17] border border-[#24302B] rounded-sm space-y-4 shadow-2xs">
            <span className="text-xs font-mono uppercase tracking-wider text-[#3DDBB0] font-bold block">
              {isEn ? "01. Overview & Business Context" : "01. Visão Geral & Contexto"}
            </span>
            <p className="text-xs sm:text-sm text-[#F2F5F3] leading-relaxed">
              {data.overview}
            </p>
            <p className="text-xs sm:text-sm text-[#BCC8C2] leading-relaxed pt-2 border-t border-[#18211D]">
              {data.businessContext}
            </p>
          </div>

          <div className="lg:col-span-6 p-6 bg-[#121A17] border border-[#24302B] rounded-sm space-y-4 shadow-2xs">
            <span className="text-xs font-mono uppercase tracking-wider text-[#3DDBB0] font-bold block">
              {isEn
                ? "02. My Role & What I Built"
                : "02. Meu Papel & Entregas"}
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-[#BCC8C2]">
              {data.roleResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3DDBB0] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* As-Is vs To-Be Workflow Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 bg-[#121A17] border border-[#24302B] rounded-sm space-y-3">
            <div className="flex items-center justify-between border-b border-[#18211D] pb-2.5">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#3A2A0A] text-[#FCD34D] rounded-sm">
                {isEn ? "BEFORE (COMMON FRICTION)" : "COMO COSTUMA SER (PROBLEMA)"}
              </span>
              <Layers className="w-4 h-4 text-[#FCD34D]" />
            </div>
            <div className="space-y-2 text-xs text-[#BCC8C2]">
              {data.asIsSteps.map((s) => (
                <div
                  key={s}
                  className="p-3 bg-[#0B100E] border border-[#24302B] rounded-sm"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-[#121A17] border-2 border-[#2BB894] rounded-sm space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#18211D] pb-2.5">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#0F2A22] text-[#3DDBB0] rounded-sm">
                {isEn
                  ? "PROPOSED FLOW (SOLUTION)"
                  : "COMO FICOU (SOLUÇÃO PROPOSTA)"}
              </span>
              <GitBranch className="w-4 h-4 text-[#3DDBB0]" />
            </div>
            <div className="space-y-2 text-xs text-[#F2F5F3] font-medium">
              {data.toBeSteps.map((s) => (
                <div
                  key={s}
                  className="p-3 bg-[#0F2A22]/50 border border-[#2BB894]/30 rounded-sm"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Design Decisions & Trade-offs */}
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#3DDBB0] font-bold block">
            {isEn
              ? "03. Key Design Decisions & Trade-offs"
              : "03. Principais Decisões de Design"}
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {data.decisions.map((dec) => (
              <div
                key={dec.title}
                className="p-5 bg-[#121A17] border border-[#24302B] rounded-sm flex flex-col justify-between space-y-3 shadow-2xs text-xs"
              >
                <div className="space-y-2.5">
                  <h2 className="text-sm font-semibold text-[#F2F5F3] border-b border-[#18211D] pb-2">
                    {dec.title}
                  </h2>
                  <p className="text-[#BCC8C2]">
                    <strong className="text-[#FCD34D] font-mono uppercase text-[10px] block">
                      {isEn ? "Problem:" : "Problema:"}
                    </strong>
                    {dec.problem}
                  </p>
                  <p className="text-[#BCC8C2]">
                    <strong className="text-[#8C9C95] font-mono uppercase text-[10px] block">
                      {isEn ? "Options Considered:" : "O que avaliei:"}
                    </strong>
                    {dec.alternatives}
                  </p>
                  <p className="text-[#F2F5F3] font-medium">
                    <strong className="text-[#3DDBB0] font-mono uppercase text-[10px] block">
                      {isEn ? "Choice Made:" : "Escolha feita:"}
                    </strong>
                    {dec.decision}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#18211D] text-[11px] font-mono text-[#3DDBB0]">
                  {dec.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Functional Validation & QA Criteria + Jump to Interactive Prototype */}
        <div className="p-6 bg-[#121A17] border border-[#24302B] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider">
              <ClipboardCheck className="w-4 h-4" />
              <span>
                {isEn
                  ? "04. Functional Checks (QA)"
                  : "04. Regras Testadas no Protótipo (QA)"}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#BCC8C2]">
              {data.qaCriteria.map((qc) => (
                <li key={qc}>• {qc}</li>
              ))}
            </ul>
          </div>

          <a
            href="#workspace"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0E8F73] hover:bg-[#10A383] text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-sm transition-colors shrink-0 self-start lg:self-center"
          >
            <span>
              {isEn
                ? "Test Interactive Prototype Below"
                : "Testar o Protótipo Interativo Abaixo"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
