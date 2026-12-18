import type { Locale } from "@/context/LanguageContext";

/**
 * Peça Certa: estudo autoral de app mobile B2B para oficinas mecânicas.
 * Todos os dados, marcas, preços e placas são fictícios.
 * Números de "Como medir" são METAS de teste, não resultados.
 */

export interface PecaCertaContent {
  meta: { label: string; value: string }[];
  transparency: string;
  title: string;
  subtitle: string;
  nav: { id: string; label: string }[];
  tldr: { label: string; text: string }[];
  context: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: { actor: string; action: string; friction?: string }[];
    cost: { value: string; label: string }[];
    costNote: string;
  };
  users: {
    eyebrow: string;
    title: string;
    intro: string;
    personas: { name: string; role: string; quote: string; needs: string[]; pains: string[] }[];
    constraintsTitle: string;
    constraints: { title: string; body: string }[];
  };
  framing: {
    eyebrow: string;
    title: string;
    hmw: string;
    inScope: string[];
    outScope: string[];
    inLabel: string;
    outLabel: string;
    hypothesesTitle: string;
    hypotheses: { hypothesis: string; test: string }[];
  };
  journey: {
    eyebrow: string;
    title: string;
    intro: string;
    before: string[];
    after: string[];
    beforeLabel: string;
    afterLabel: string;
  };
  decisions: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; problem: string; choice: string; discarded: string; tradeoff: string }[];
    labels: { problem: string; choice: string; discarded: string; tradeoff: string };
  };
  prototype: {
    eyebrow: string;
    title: string;
    intro: string;
    uiNote: string;
    scenariosLabel: string;
    whyLabel: string;
    resetLabel: string;
  };
  states: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { state: string; when: string; response: string }[];
  };
  metrics: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { metric: string; target: string; how: string }[];
    note: string;
  };
  learnings: {
    eyebrow: string;
    title: string;
    items: string[];
    nextTitle: string;
    next: string[];
  };
  footer: { prev: string; next: string; all: string };
}

const pt: PecaCertaContent = {
  title: "Peça Certa",
  subtitle:
    "App para oficinas mecânicas pedirem autopeças à distribuidora pela placa do carro, com compatibilidade, preço e prazo de entrega na mesma tela.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Mobile · iOS e Android" },
    { label: "Tipo", value: "Estudo autoral · 2026" },
    { label: "Entregas", value: "Jornada, fluxos, UI, estados, protótipo" },
  ],
  transparency:
    "Estudo autoral. Parte de uma situação que vi de perto nas implantações de ERP em distribuidoras de autopeças (pedidos chegando por telefone e WhatsApp enquanto o vendedor atende o balcão). Marcas, placas, preços e estoques são fictícios. Os números em \"Como medir\" são metas para teste, não resultados.",
  nav: [
    { id: "resumo", label: "Resumo" },
    { id: "contexto", label: "Contexto" },
    { id: "usuarios", label: "Quem usa" },
    { id: "problema", label: "Problema" },
    { id: "decisoes", label: "Decisões" },
    { id: "prototipo", label: "Protótipo" },
    { id: "estados", label: "Estados" },
    { id: "medir", label: "Como medir" },
    { id: "aprendizados", label: "Aprendizados" },
  ],
  tldr: [
    {
      label: "Problema",
      text: "O mecânico pede peça por áudio e foto no WhatsApp. O vendedor da distribuidora traduz isso para o ERP, confirma ano e motor por mensagem e, mesmo assim, a peça errada chega e o carro fica parado no elevador.",
    },
    {
      label: "Solução",
      text: "Um app onde a busca começa pela placa: o carro é identificado, o catálogo já vem filtrado pelo que serve nele e cada opção mostra preço, estoque e em quantos minutos chega.",
    },
    {
      label: "Meu papel",
      text: "Do enquadramento do problema ao protótipo em código: jornada atual, personas, arquitetura mobile, UI, estados de erro e plano de medição.",
    },
    {
      label: "Como saberia que deu certo",
      text: "Pedido completo em menos de 2 minutos, menos devoluções por aplicação errada e menos pedidos que precisam virar ligação para o balcão.",
    },
  ],
  context: {
    eyebrow: "Contexto",
    title: "Hoje o pedido acontece numa conversa de WhatsApp",
    intro:
      "Uma oficina pequena não tem estoque. Quando o carro entra no elevador, o mecânico descobre a peça que precisa e pede para a distribuidora mais próxima. O caminho costuma ser este:",
    steps: [
      { actor: "Mecânico", action: "Tira foto da peça gasta e manda áudio: \"pastilha do Onix 2019, tem aí?\"", friction: "Informação vaga" },
      { actor: "Vendedor", action: "Ouve o áudio entre um cliente e outro no balcão e procura no ERP pela descrição.", friction: "Fila no balcão" },
      { actor: "Vendedor", action: "Pergunta motor, versão ou chassi, porque existem 3 pastilhas diferentes para o mesmo modelo.", friction: "Vai e volta" },
      { actor: "Mecânico", action: "Responde quando sai debaixo do carro. Recebe preço e confirma com o dono do veículo.", friction: "Espera" },
      { actor: "Distribuidora", action: "Separa e envia por motoboy. Sem previsão clara de chegada.", friction: "Prazo incerto" },
      { actor: "Mecânico", action: "Se a peça não serve, devolve e começa tudo de novo, com o carro ocupando o elevador.", friction: "Retrabalho" },
    ],
    cost: [
      { value: "6", label: "trocas de mensagem num pedido simples" },
      { value: "2", label: "pessoas fazendo a mesma busca" },
      { value: "1", label: "elevador parado esperando a peça" },
    ],
    costNote: "Contagem feita a partir do fluxo acima, não de dados de campo.",
  },
  users: {
    eyebrow: "Quem usa",
    title: "Duas pontas do mesmo pedido",
    intro:
      "O app é do mecânico, mas o pedido termina no balcão da distribuidora. Desenhei pensando nos dois lados.",
    personas: [
      {
        name: "Seu Carlos",
        role: "Dono de oficina pequena · 2 elevadores · usa o celular para tudo",
        quote: "\"Eu não quero catálogo. Quero saber se tem a peça que serve nesse carro e quando chega.\"",
        needs: ["Achar a peça certa sem decorar código", "Saber preço e prazo antes de ligar para o cliente", "Pedir com uma mão, rápido"],
        pains: ["Peça errada = carro parado mais um dia", "Repetir a mesma informação em toda mensagem", "Não saber se o motoboy já saiu"],
      },
      {
        name: "Juliana",
        role: "Vendedora de balcão e televendas na distribuidora",
        quote: "\"Eu atendo o balcão, o telefone e o WhatsApp ao mesmo tempo.\"",
        needs: ["Receber pedidos já completos e com o veículo identificado", "Menos interrupção no balcão", "Ver o histórico da oficina"],
        pains: ["Áudios longos e fotos sem contexto", "Pedido que volta por aplicação errada", "Confirmar a mesma coisa várias vezes"],
      },
    ],
    constraintsTitle: "Onde o app é usado",
    constraints: [
      { title: "Mãos sujas e uma mão livre", body: "Alvos grandes, ações principais no alcance do polegar e pouca digitação." },
      { title: "Galpão com sinal fraco", body: "O pedido precisa sobreviver a uma queda de conexão sem se perder." },
      { title: "Luz forte e barulho", body: "Contraste alto e informação que não depende de som." },
      { title: "Carro no elevador", body: "Cada minuto conta. Prazo de entrega é tão importante quanto preço." },
    ],
  },
  framing: {
    eyebrow: "Problema",
    title: "O enquadramento que guiou as decisões",
    hmw: "Como ajudar o mecânico a pedir a peça certa, com preço e prazo claros, sem depender de uma conversa com o balcão?",
    inLabel: "Dentro do escopo",
    outLabel: "Fora do escopo (por enquanto)",
    inScope: [
      "Identificar o veículo pela placa, com alternativa por modelo",
      "Buscar peças já filtradas pelo veículo",
      "Comparar equivalentes por preço, prazo e garantia",
      "Fechar o pedido faturado e acompanhar a entrega",
    ],
    outScope: [
      "Orçamento para o dono do carro",
      "Gestão de ordem de serviço da oficina",
      "Marketplace com várias distribuidoras",
    ],
    hypothesesTitle: "Hipóteses e como eu testaria",
    hypotheses: [
      { hypothesis: "Começar pela placa reduz o vai e volta sobre versão e motor.", test: "Teste moderado com 5 mecânicos: pedir 3 peças reais, contando quantas vezes a pessoa precisa confirmar o veículo." },
      { hypothesis: "Mostrar prazo em minutos muda a escolha entre marcas.", test: "Comparar a escolha com e sem o prazo visível no card (teste A/B no protótipo)." },
      { hypothesis: "O mecânico confia mais num \"serve no seu carro\" com a ressalva explícita do que num selo genérico.", test: "Entrevista após a tarefa: o que você conferiria antes de confirmar?" },
    ],
  },
  journey: {
    eyebrow: "Nova jornada",
    title: "De 6 trocas de mensagem para 4 toques",
    intro: "A jornada nova tira a tradução do balcão do caminho crítico. O vendedor só entra quando há uma exceção.",
    beforeLabel: "Hoje",
    afterLabel: "Com o Peça Certa",
    before: [
      "Foto + áudio no WhatsApp",
      "Vendedor procura no ERP",
      "Pergunta motor e versão",
      "Espera resposta",
      "Passa preço",
      "Confirma e envia sem prazo",
    ],
    after: [
      "Digita ou escaneia a placa",
      "Escolhe o sistema (ex.: freios)",
      "Compara opções que servem no carro",
      "Confirma pedido com prazo de chegada",
    ],
  },
  decisions: {
    eyebrow: "Decisões de design",
    title: "O que escolhi e o que deixei de lado",
    intro: "Cada decisão veio com alternativas consideradas e o custo de escolher. É o tipo de conversa que levo para produto e engenharia.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo da escolha" },
    items: [
      {
        title: "A busca começa pela placa",
        problem: "Nome de peça varia de oficina para oficina, e o mesmo modelo tem versões com peças diferentes.",
        choice: "Primeira tela pede a placa (digitada ou pela câmera). O app identifica marca, modelo, ano e motor e o catálogo já abre filtrado.",
        discarded: "Busca por texto livre como entrada principal (repete o problema do áudio) e catálogo por categoria sem veículo (lista grande demais).",
        tradeoff: "Depende de uma base de placas. Se a placa não é encontrada, o fallback é escolher marca, modelo, ano e motor em 4 passos.",
      },
      {
        title: "Compatibilidade com ressalva visível",
        problem: "Um selo \"compatível\" genérico não ajuda quando a peça muda no meio do ano-modelo.",
        choice: "Cada peça mostra \"Serve no seu Onix 1.0 2019\" e, quando existe, a ressalva em destaque: \"confira: chassi a partir de ...\".",
        discarded: "Esconder a ressalva no detalhe da peça. Pareceria mais limpo, mas transfere o erro para a entrega.",
        tradeoff: "O card fica um pouco mais alto. Aceitei, porque é exatamente o ponto em que a devolução nasce.",
      },
      {
        title: "Prazo de chegada ao lado do preço",
        problem: "Com o carro no elevador, chegar em 40 minutos pode valer mais do que economizar alguns reais.",
        choice: "Card mostra preço, estoque na filial e \"chega em ~40 min\" no mesmo peso visual. A ordenação padrão é por prazo.",
        discarded: "Ordenar por menor preço, que é o padrão de e-commerce, mas não o critério de quem está com o carro aberto.",
        tradeoff: "Exige que a distribuidora calcule o prazo por filial e rota. Para o MVP, uma estimativa por faixa de distância.",
      },
      {
        title: "Equivalentes lado a lado",
        problem: "O mecânico escolhe a marca conforme o cliente: original para um, linha econômica para outro.",
        choice: "Até 3 opções na mesma tela (original, intermediária, econômica), com preço, garantia e prazo comparáveis.",
        discarded: "Uma página por marca, que obriga a abrir, voltar e lembrar valores.",
        tradeoff: "Limita a lista visível a 3. As demais ficam em \"ver mais marcas\".",
      },
      {
        title: "Pedido preso à placa do carro",
        problem: "Na hora de devolver ou repetir uma compra, ninguém lembra para qual carro foi a peça.",
        choice: "Todo pedido guarda a placa. A tela inicial mostra os carros que estão na oficina e o histórico de cada um.",
        discarded: "Histórico só por data, como uma lista de pedidos comum.",
        tradeoff: "Mais um dado no pedido. Em troca, a devolução e a recompra ficam a 2 toques.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Teste o fluxo principal",
    intro:
      "Protótipo navegável em código. Siga o pedido de uma pastilha de freio ou troque o cenário para ver como o app se comporta quando algo dá errado.",
    uiNote: "A interface do app está em português porque o produto é pensado para o mercado brasileiro.",
    scenariosLabel: "Cenário",
    whyLabel: "Por que esta tela é assim",
    resetLabel: "Recomeçar",
  },
  states: {
    eyebrow: "Estados e exceções",
    title: "O que acontece quando algo sai do caminho feliz",
    intro: "Em B2B a exceção é rotina. Defini cada estado com a resposta do app, que vira critério de aceite para o time.",
    items: [
      { state: "Placa não encontrada", when: "Carro importado, placa nova ou erro de digitação.", response: "Mantém a placa digitada, sugere conferir e oferece escolher o veículo por marca, modelo, ano e motor." },
      { state: "Sem estoque na filial", when: "A peça existe, mas não na filial mais próxima.", response: "Mostra outra filial com o prazo novo e um equivalente disponível agora. Nunca um beco sem saída." },
      { state: "Ressalva de aplicação", when: "A peça muda no meio do ano-modelo.", response: "Selo laranja com o que conferir antes de pedir. Pedido só segue depois de o mecânico confirmar." },
      { state: "Limite de crédito", when: "O pedido passa do limite faturado da oficina.", response: "Mostra quanto falta, oferece pagar a diferença via Pix e avisa o vendedor responsável." },
      { state: "Sem conexão", when: "Sinal cai no galpão.", response: "O carrinho fica salvo no aparelho e o pedido entra numa fila que é enviada quando a conexão volta, com aviso claro." },
    ],
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para saber se funcionou",
    intro: "São metas de teste para um piloto com poucas oficinas, não resultados.",
    note: "Linha de base viria dos pedidos via WhatsApp no mês anterior ao piloto.",
    items: [
      { metric: "Tempo até o pedido", target: "< 2 min", how: "Da abertura do app até a confirmação, medido no piloto." },
      { metric: "Devolução por aplicação errada", target: "−50%", how: "Devoluções com motivo \"não serve\" comparadas à linha de base." },
      { metric: "Pedidos que viram ligação", target: "< 15%", how: "Pedidos do app em que o balcão precisou ligar para a oficina." },
      { metric: "Adoção", target: "60% dos pedidos", how: "Parte dos pedidos das oficinas do piloto feita pelo app depois de 8 semanas." },
    ],
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que este estudo reforçou",
    items: [
      "No B2B mobile, a tela mais importante é a que evita o erro caro, não a mais bonita. Aqui é o card com a compatibilidade.",
      "A vivência de balcão no ERP me deu as perguntas certas: o problema real não era achar a peça, era confirmar que ela serve.",
      "Desenhar os estados de exceção junto com o fluxo feliz já entrega metade dos critérios de aceite para engenharia.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar o fluxo com 5 mecânicos e 2 vendedores de balcão",
      "Desenhar a visão do balcão: fila de pedidos do app dentro do ERP",
      "Validar com engenharia a origem dos dados de placa e de prazo",
    ],
  },
  footer: { prev: "Anterior", next: "Próximo case", all: "Todos os projetos" },
};

const en: PecaCertaContent = {
  title: "Peça Certa",
  subtitle:
    "An app for repair shops to order auto parts from their distributor by license plate, with fitment, price and delivery time on the same screen.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Mobile · iOS & Android" },
    { label: "Type", value: "Independent study · 2026" },
    { label: "Deliverables", value: "Journey, flows, UI, states, prototype" },
  ],
  transparency:
    "Independent study. It starts from a situation I saw first-hand during ERP rollouts at auto parts distributors (orders arriving by phone and WhatsApp while the rep serves the counter). Brands, plates, prices and stock are fictional. Numbers under \"How to measure\" are test targets, not results.",
  nav: [
    { id: "resumo", label: "Summary" },
    { id: "contexto", label: "Context" },
    { id: "usuarios", label: "Users" },
    { id: "problema", label: "Problem" },
    { id: "decisoes", label: "Decisions" },
    { id: "prototipo", label: "Prototype" },
    { id: "estados", label: "States" },
    { id: "medir", label: "Measuring" },
    { id: "aprendizados", label: "Learnings" },
  ],
  tldr: [
    {
      label: "Problem",
      text: "Mechanics order parts with voice notes and photos on WhatsApp. The distributor's rep translates that into the ERP, confirms year and engine by message, and still the wrong part arrives while the car sits on the lift.",
    },
    {
      label: "Solution",
      text: "An app where search starts from the license plate: the car is identified, the catalog is already filtered to what fits, and each option shows price, stock and how many minutes until it arrives.",
    },
    {
      label: "My role",
      text: "From problem framing to coded prototype: current journey, personas, mobile architecture, UI, error states and a measurement plan.",
    },
    {
      label: "How I'd know it worked",
      text: "A full order in under 2 minutes, fewer returns caused by wrong fitment and fewer orders that turn into a phone call to the counter.",
    },
  ],
  context: {
    eyebrow: "Context",
    title: "Today, an order is a WhatsApp conversation",
    intro:
      "A small repair shop keeps no stock. When a car goes up on the lift, the mechanic finds the part needed and orders it from the nearest distributor. The path usually looks like this:",
    steps: [
      { actor: "Mechanic", action: "Takes a photo of the worn part and sends a voice note: \"brake pads for a 2019 Onix, got any?\"", friction: "Vague info" },
      { actor: "Rep", action: "Listens between counter customers and searches the ERP by description.", friction: "Counter queue" },
      { actor: "Rep", action: "Asks for engine, trim or chassis, because the same model has 3 different pads.", friction: "Back and forth" },
      { actor: "Mechanic", action: "Replies once out from under the car. Gets a price and checks with the car owner.", friction: "Waiting" },
      { actor: "Distributor", action: "Picks and ships by motorbike courier. No clear arrival time.", friction: "Unclear ETA" },
      { actor: "Mechanic", action: "If the part doesn't fit, returns it and starts over, with the car still on the lift.", friction: "Rework" },
    ],
    cost: [
      { value: "6", label: "message exchanges in a simple order" },
      { value: "2", label: "people doing the same search" },
      { value: "1", label: "lift blocked waiting for the part" },
    ],
    costNote: "Counted from the flow above, not from field data.",
  },
  users: {
    eyebrow: "Users",
    title: "Two ends of the same order",
    intro: "The app belongs to the mechanic, but the order ends at the distributor's counter. I designed for both sides.",
    personas: [
      {
        name: "Carlos",
        role: "Owns a small shop · 2 lifts · runs everything from his phone",
        quote: "\"I don't want a catalog. I want to know if you have the part that fits this car and when it gets here.\"",
        needs: ["Find the right part without memorizing codes", "Know price and ETA before calling the customer", "Order quickly, one-handed"],
        pains: ["Wrong part = car stuck one more day", "Repeating the same info in every message", "Not knowing if the courier has left"],
      },
      {
        name: "Juliana",
        role: "Counter and phone sales rep at the distributor",
        quote: "\"I handle the counter, the phone and WhatsApp at the same time.\"",
        needs: ["Receive complete orders with the vehicle already identified", "Fewer interruptions at the counter", "See the shop's history"],
        pains: ["Long voice notes and photos with no context", "Orders coming back for wrong fitment", "Confirming the same thing several times"],
      },
    ],
    constraintsTitle: "Where the app is used",
    constraints: [
      { title: "Dirty hands, one free hand", body: "Large targets, primary actions within thumb reach and little typing." },
      { title: "Weak signal in the garage", body: "An order must survive a dropped connection without getting lost." },
      { title: "Bright light and noise", body: "High contrast and information that doesn't rely on sound." },
      { title: "Car on the lift", body: "Every minute counts. Delivery time matters as much as price." },
    ],
  },
  framing: {
    eyebrow: "Problem",
    title: "The framing behind every decision",
    hmw: "How might we help mechanics order the right part, with clear price and delivery time, without depending on a conversation with the counter?",
    inLabel: "In scope",
    outLabel: "Out of scope (for now)",
    inScope: [
      "Identify the vehicle by plate, with a model-based fallback",
      "Search parts already filtered by vehicle",
      "Compare equivalents by price, delivery time and warranty",
      "Place an invoiced order and track delivery",
    ],
    outScope: ["Quotes for the car owner", "Shop work-order management", "Marketplace with several distributors"],
    hypothesesTitle: "Hypotheses and how I'd test them",
    hypotheses: [
      { hypothesis: "Starting from the plate cuts the back and forth about trim and engine.", test: "Moderated test with 5 mechanics ordering 3 real parts, counting how often they need to confirm the vehicle." },
      { hypothesis: "Showing delivery time in minutes changes the brand choice.", test: "Compare choices with and without ETA on the card (A/B in the prototype)." },
      { hypothesis: "Mechanics trust \"fits your car\" with an explicit caveat more than a generic badge.", test: "Post-task interview: what would you check before confirming?" },
    ],
  },
  journey: {
    eyebrow: "New journey",
    title: "From 6 message exchanges to 4 taps",
    intro: "The new journey takes the counter's translation off the critical path. The rep only steps in on exceptions.",
    beforeLabel: "Today",
    afterLabel: "With Peça Certa",
    before: ["Photo + voice note on WhatsApp", "Rep searches the ERP", "Asks engine and trim", "Waits for a reply", "Sends price", "Confirms and ships with no ETA"],
    after: ["Type or scan the plate", "Pick the system (e.g. brakes)", "Compare options that fit the car", "Confirm order with arrival time"],
  },
  decisions: {
    eyebrow: "Design decisions",
    title: "What I chose and what I left out",
    intro: "Each decision came with the alternatives considered and the cost of choosing. It's the kind of conversation I bring to product and engineering.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Trade-off" },
    items: [
      {
        title: "Search starts from the plate",
        problem: "Part names vary between shops, and the same model has trims with different parts.",
        choice: "The first screen asks for the plate (typed or via camera). The app identifies make, model, year and engine, and the catalog opens pre-filtered.",
        discarded: "Free-text search as the main entry (repeats the voice-note problem) and a category catalog with no vehicle (list too long).",
        tradeoff: "Depends on a plate database. If the plate isn't found, the fallback is picking make, model, year and engine in 4 steps.",
      },
      {
        title: "Fitment with a visible caveat",
        problem: "A generic \"compatible\" badge doesn't help when the part changes mid model-year.",
        choice: "Each part shows \"Fits your 2019 Onix 1.0\" and, when there is one, a highlighted caveat: \"check: chassis from ...\".",
        discarded: "Hiding the caveat in the part detail. It would look cleaner but pushes the error to delivery.",
        tradeoff: "The card gets a bit taller. I accepted it because that's exactly where returns start.",
      },
      {
        title: "Arrival time next to price",
        problem: "With the car on the lift, arriving in 40 minutes can be worth more than saving a few reais.",
        choice: "Cards show price, branch stock and \"arrives in ~40 min\" with the same visual weight. Default sort is by arrival time.",
        discarded: "Sorting by lowest price, the e-commerce default, but not the criterion of someone with the car open.",
        tradeoff: "Requires the distributor to compute ETA by branch and route. For the MVP, an estimate by distance band.",
      },
      {
        title: "Equivalents side by side",
        problem: "Mechanics pick the brand per customer: original for one, budget line for another.",
        choice: "Up to 3 options on the same screen (original, mid, budget), with comparable price, warranty and ETA.",
        discarded: "One page per brand, forcing users to open, go back and remember values.",
        tradeoff: "Limits the visible list to 3. Others live under \"more brands\".",
      },
      {
        title: "Orders tied to the license plate",
        problem: "When returning or reordering, nobody remembers which car the part was for.",
        choice: "Every order stores the plate. Home shows the cars currently in the shop and each one's history.",
        discarded: "Date-only history, like a regular order list.",
        tradeoff: "One more field per order. In return, returns and reorders are 2 taps away.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try the main flow",
    intro: "A coded, navigable prototype. Follow a brake pad order or switch the scenario to see how the app behaves when something goes wrong.",
    uiNote: "The app UI is in Portuguese because the product targets the Brazilian market.",
    scenariosLabel: "Scenario",
    whyLabel: "Why this screen looks like this",
    resetLabel: "Restart",
  },
  states: {
    eyebrow: "States & exceptions",
    title: "What happens off the happy path",
    intro: "In B2B, exceptions are routine. I defined each state with the app's response, which becomes acceptance criteria for the team.",
    items: [
      { state: "Plate not found", when: "Imported car, new plate or typo.", response: "Keeps the typed plate, suggests checking it and offers picking the vehicle by make, model, year and engine." },
      { state: "Out of stock at branch", when: "The part exists, but not at the nearest branch.", response: "Shows another branch with the new ETA and an equivalent available now. Never a dead end." },
      { state: "Fitment caveat", when: "The part changes mid model-year.", response: "Orange badge with what to check before ordering. The order only proceeds after the mechanic confirms." },
      { state: "Credit limit", when: "The order exceeds the shop's invoiced limit.", response: "Shows the gap, offers paying the difference via Pix and notifies the account rep." },
      { state: "Offline", when: "Signal drops in the garage.", response: "The cart is saved on the device and the order is queued and sent when the connection returns, with a clear notice." },
    ],
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets to know if it worked",
    intro: "These are test targets for a small pilot with a few shops, not results.",
    note: "Baseline would come from WhatsApp orders in the month before the pilot.",
    items: [
      { metric: "Time to order", target: "< 2 min", how: "From opening the app to confirmation, measured in the pilot." },
      { metric: "Returns for wrong fitment", target: "−50%", how: "Returns tagged \"doesn't fit\" against the baseline." },
      { metric: "Orders that become a call", target: "< 15%", how: "App orders where the counter had to call the shop." },
      { metric: "Adoption", target: "60% of orders", how: "Share of pilot shops' orders placed in the app after 8 weeks." },
    ],
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What this study reinforced",
    items: [
      "In B2B mobile, the most important screen is the one that prevents the expensive mistake, not the prettiest one. Here, it's the fitment card.",
      "My counter experience with the ERP gave me the right questions: the real problem wasn't finding the part, it was confirming it fits.",
      "Designing exception states alongside the happy path already hands engineering half of the acceptance criteria.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test the flow with 5 mechanics and 2 counter reps",
      "Design the counter view: a queue of app orders inside the ERP",
      "Validate with engineering where plate and ETA data come from",
    ],
  },
  footer: { prev: "Previous", next: "Next case", all: "All projects" },
};

export const PECA_CERTA_CONTENT: Record<Locale, PecaCertaContent> = { pt, en };
