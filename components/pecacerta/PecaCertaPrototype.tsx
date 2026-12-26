"use client";

import { useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Battery,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Cog,
  Disc3,
  Filter,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShoppingCart,
  Signal,
  Thermometer,
  Truck,
  WifiOff,
  Wrench,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

/* ------------------------------------------------------------------ */
/* Dados fictícios                                                     */
/* ------------------------------------------------------------------ */

type Scenario = "happy" | "notFound" | "noStock" | "offline";
type Screen = "home" | "notFound" | "vehicle" | "results" | "cart" | "queued" | "tracking";

interface PartOption {
  id: string;
  brand: string;
  line: string;
  price: number;
  warranty: string;
  eta: string;
  etaMinutes: number;
  stock: string;
  caveat?: string;
  outOfStock?: boolean;
}

const VEHICLE = {
  plate: "BRA2E19",
  name: "Chevrolet Onix",
  detail: "1.0 LT · 2019 · Flex · 12V",
};

const RECENT_CARS = [
  { plate: "BRA2E19", name: "Onix 1.0 2019", status: "No elevador 1" },
  { plate: "QTR4B21", name: "HB20 1.6 2020", status: "Aguardando peça" },
  { plate: "MNO7C88", name: "Strada 1.4 2018", status: "Pronto p/ retirar" },
];

const CATEGORIES = [
  { label: "Freios", icon: Disc3 },
  { label: "Suspensão", icon: Wrench },
  { label: "Filtros", icon: Filter },
  { label: "Motor", icon: Cog },
  { label: "Elétrica", icon: Zap },
  { label: "Arrefecimento", icon: Thermometer },
];

const PARTS_HAPPY: PartOption[] = [
  { id: "a", brand: "Linha Original", line: "Pastilha dianteira", price: 189.9, warranty: "12 meses", eta: "~40 min", etaMinutes: 40, stock: "8 na filial Centro" },
  { id: "b", brand: "TecFreio", line: "Pastilha dianteira cerâmica", price: 129.9, warranty: "6 meses", eta: "~40 min", etaMinutes: 40, stock: "14 na filial Centro", caveat: "Confira: chassi a partir de KB100000" },
  { id: "c", brand: "Vexo", line: "Pastilha dianteira", price: 84.5, warranty: "3 meses", eta: "~2h", etaMinutes: 120, stock: "3 na filial Norte" },
];

const PARTS_NO_STOCK: PartOption[] = [
  { id: "a", brand: "Linha Original", line: "Pastilha dianteira", price: 189.9, warranty: "12 meses", eta: "~1h30", etaMinutes: 90, stock: "Sem estoque no Centro · 2 na filial Norte", outOfStock: true },
  { id: "b", brand: "TecFreio", line: "Pastilha dianteira cerâmica", price: 129.9, warranty: "6 meses", eta: "~40 min", etaMinutes: 40, stock: "14 na filial Centro", caveat: "Confira: chassi a partir de KB100000" },
  { id: "c", brand: "Vexo", line: "Pastilha dianteira", price: 84.5, warranty: "3 meses", eta: "~2h", etaMinutes: 120, stock: "3 na filial Norte" },
];

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* ------------------------------------------------------------------ */
/* Notas de design (lado de fora do celular)                           */
/* ------------------------------------------------------------------ */

const NOTES: Record<Screen, { pt: { title: string; body: string }; en: { title: string; body: string } }> = {
  home: {
    pt: { title: "Placa primeiro, carros da oficina logo abaixo", body: "A ação principal fica no centro, com câmera para não digitar. Os carros que já estão na oficina viram atalhos, porque a mesma placa costuma gerar mais de um pedido no dia." },
    en: { title: "Plate first, shop cars right below", body: "The main action sits in the middle, with a camera option to avoid typing. Cars already in the shop become shortcuts, since one plate often leads to several orders a day." },
  },
  notFound: {
    pt: { title: "Nunca um beco sem saída", body: "A placa digitada continua visível para conferir. O caminho alternativo (marca, modelo, ano, motor) aparece como botão principal, não como link escondido." },
    en: { title: "Never a dead end", body: "The typed plate stays visible to double-check. The alternative path (make, model, year, engine) is the primary button, not a hidden link." },
  },
  vehicle: {
    pt: { title: "Confirmação do carro antes do catálogo", body: "Versão e motor ficam explícitos no topo. É a informação que hoje gera o vai e volta no WhatsApp. As categorias são grandes para tocar com uma mão." },
    en: { title: "Confirm the car before the catalog", body: "Trim and engine are explicit at the top. That's the info that causes back and forth on WhatsApp today. Categories are large for one-handed taps." },
  },
  results: {
    pt: { title: "Preço, estoque e prazo com o mesmo peso", body: "Ordenado por prazo de chegada, não por preço. A ressalva de aplicação aparece no próprio card, em laranja, porque é ali que a devolução nasce." },
    en: { title: "Price, stock and ETA with equal weight", body: "Sorted by arrival time, not price. The fitment caveat shows on the card itself, in orange, because that's where returns start." },
  },
  cart: {
    pt: { title: "Resumo que responde: chega quando, custa quanto", body: "Previsão de chegada no topo, placa do carro vinculada ao pedido e limite de crédito visível antes de confirmar. O botão fica no alcance do polegar." },
    en: { title: "A summary that answers: when and how much", body: "ETA on top, the car's plate tied to the order and credit limit visible before confirming. The button sits within thumb reach." },
  },
  queued: {
    pt: { title: "Sem sinal, sem perder o pedido", body: "O pedido fica salvo no aparelho e entra numa fila. O aviso diz o que aconteceu e o que vai acontecer, sem jargão técnico." },
    en: { title: "No signal, no lost order", body: "The order is saved on the device and queued. The notice says what happened and what will happen next, with no technical jargon." },
  },
  tracking: {
    pt: { title: "Acompanhamento em etapas simples", body: "Quatro etapas com horário previsto. Se algo atrasar, o contato do balcão está a um toque, já com o número do pedido." },
    en: { title: "Tracking in simple steps", body: "Four steps with expected times. If something is late, the counter is one tap away, with the order number attached." },
  },
};

const STEP_LABELS: Record<"pt" | "en", Partial<Record<Screen, string>>> = {
  pt: { home: "Placa", vehicle: "Veículo", results: "Peças", cart: "Pedido", tracking: "Entrega" },
  en: { home: "Plate", vehicle: "Vehicle", results: "Parts", cart: "Order", tracking: "Delivery" },
};

const SCENARIOS: { id: Scenario; pt: string; en: string }[] = [
  { id: "happy", pt: "Caminho feliz", en: "Happy path" },
  { id: "notFound", pt: "Placa não encontrada", en: "Plate not found" },
  { id: "noStock", pt: "Sem estoque na filial", en: "Out of stock" },
  { id: "offline", pt: "Sem conexão", en: "Offline" },
];

/* ------------------------------------------------------------------ */
/* Componentes de UI do app                                            */
/* ------------------------------------------------------------------ */

function AppHeader({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-4 pb-3 pt-1">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar"
          className="-ml-1 flex h-10 w-10 items-center justify-center rounded-full text-[#1C1917] hover:bg-black/5"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      ) : null}
      <h3 className="flex-1 truncate text-[17px] font-semibold tracking-tight text-[#1C1917]">{title}</h3>
      {right}
    </div>
  );
}

function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#E8590C] text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(232,89,12,0.7)] transition-colors hover:bg-[#D9480F] disabled:bg-[#D6D3D1] disabled:shadow-none"
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Protótipo                                                           */
/* ------------------------------------------------------------------ */

export default function PecaCertaPrototype({
  labels,
}: {
  labels: { scenariosLabel: string; whyLabel: string; resetLabel: string; uiNote: string };
}) {
  const { locale } = useLanguage();
  const [scenario, setScenario] = useState<Scenario>("happy");
  const [screen, setScreen] = useState<Screen>("home");
  const [plate, setPlate] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [caveatOk, setCaveatOk] = useState(false);

  const parts = scenario === "noStock" ? PARTS_NO_STOCK : PARTS_HAPPY;
  const part = parts.find((p) => p.id === selected) ?? null;

  const reset = (next: Scenario = scenario) => {
    setScenario(next);
    setScreen("home");
    setPlate("");
    setSelected(null);
    setQty(1);
    setCaveatOk(false);
  };

  const submitPlate = (value: string) => {
    setPlate(value);
    setScreen(scenario === "notFound" ? "notFound" : "vehicle");
  };

  const choosePart = (id: string) => {
    setSelected(id);
    setQty(1);
    setCaveatOk(false);
    setScreen("cart");
  };

  const confirmOrder = () => setScreen(scenario === "offline" ? "queued" : "tracking");

  const note = NOTES[screen][locale];
  const total = part ? part.price * qty : 0;
  const creditLeft = 1450;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Controles e notas */}
      <div className="space-y-6 lg:col-span-5 lg:pt-6">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8C9C95]">{labels.scenariosLabel}</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={labels.scenariosLabel}>
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={scenario === s.id}
                onClick={() => reset(s.id)}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  scenario === s.id
                    ? "bg-[#0E8F73] text-white"
                    : "bg-[#121A17] text-[#BCC8C2] ring-1 ring-inset ring-[#24302B] hover:ring-[#F2F5F3]"
                }`}
              >
                {s[locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B]" aria-live="polite">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FB923C]">{labels.whyLabel}</p>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#F2F5F3]">{note.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#BCC8C2]">{note.body}</p>
        </div>

        <ol className="flex flex-wrap gap-1.5 text-xs text-[#8C9C95]">
          {(["home", "vehicle", "results", "cart", "tracking"] as Screen[]).map((s, i) => {
            const order = ["home", "notFound", "vehicle", "results", "cart", "queued", "tracking"];
            const done = order.indexOf(screen) >= order.indexOf(s);
            return (
              <li
                key={s}
                className={`rounded-full px-2.5 py-1 tabular-nums ${done ? "bg-[#3A1F10] text-[#FDBA74]" : "bg-[#18211D]"}`}
              >
                {i + 1}. {STEP_LABELS[locale][s]}
              </li>
            );
          })}
        </ol>

        <div className="flex items-center justify-between gap-4 text-xs text-[#8C9C95]">
          <span>{labels.uiNote}</span>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex shrink-0 items-center gap-1.5 py-2 font-semibold text-[#3DDBB0] hover:text-[#6EE7C5]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {labels.resetLabel}
          </button>
        </div>
      </div>

      {/* Celular */}
      <div className="flex justify-center lg:col-span-7">
        <div className="relative w-full max-w-[340px] rounded-[3rem] bg-[#1C1917] p-3 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.6)]">
          <div className="absolute left-1/2 top-3 z-20 h-7 w-28 -translate-x-1/2 rounded-b-2xl bg-[#1C1917]" />
          <div
            lang="pt-BR"
            className="relative flex h-[680px] flex-col overflow-hidden rounded-[2.4rem] bg-[#F7F5F2] font-sans text-[#1C1917]"
          >
            {/* Status bar */}
            <div className="flex items-center justify-between px-7 pb-2 pt-3 text-[12px] font-semibold">
              <span className="tabular-nums">10:02</span>
              <span className="flex items-center gap-1.5">
                {scenario === "offline" && (screen === "cart" || screen === "queued") ? (
                  <WifiOff className="h-3.5 w-3.5 text-[#B91C1C]" />
                ) : (
                  <Signal className="h-3.5 w-3.5" />
                )}
                <Battery className="h-4 w-4" />
              </span>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-none">
              {/* HOME */}
              {screen === "home" && (
                <div className="flex flex-col gap-6 px-5 pb-6 pt-2">
                  <div>
                    <p className="text-sm text-[#78716C]">Oficina do Carlos</p>
                    <h3 className="mt-1 text-[26px] font-bold leading-tight tracking-tight">Qual carro está no elevador?</h3>
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      submitPlate(plate || VEHICLE.plate);
                    }}
                    className="space-y-3"
                  >
                    <label htmlFor="pc-plate" className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                      Placa
                    </label>
                    <div className="flex items-stretch overflow-hidden rounded-2xl bg-white ring-2 ring-[#1C1917]">
                      <span className="flex w-10 flex-col items-center justify-center bg-[#1D4ED8] text-[8px] font-bold text-white">
                        BR
                      </span>
                      <input
                        id="pc-plate"
                        value={plate}
                        onChange={(e) => setPlate(e.target.value.toUpperCase().slice(0, 7))}
                        placeholder={VEHICLE.plate}
                        autoComplete="off"
                        className="min-w-0 flex-1 bg-transparent px-3 py-3.5 font-mono text-[22px] font-bold tracking-[0.18em] placeholder:text-[#D6D3D1] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => submitPlate(VEHICLE.plate)}
                        aria-label="Ler placa com a câmera"
                        className="flex w-14 items-center justify-center border-l border-[#E7E5E4] text-[#1C1917] hover:bg-[#F5F5F4]"
                      >
                        <Camera className="h-5 w-5" />
                      </button>
                    </div>
                    <PrimaryButton type="submit">
                      <Search className="h-5 w-5" /> Buscar peças
                    </PrimaryButton>
                  </form>

                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">Carros na oficina</p>
                    {RECENT_CARS.map((car) => (
                      <button
                        type="button"
                        key={car.plate}
                        onClick={() => submitPlate(car.plate)}
                        className="flex w-full items-center gap-3 rounded-2xl bg-white p-3.5 text-left ring-1 ring-[#E7E5E4] hover:ring-[#1C1917]"
                      >
                        <span className="rounded-md bg-[#F5F5F4] px-2 py-1 font-mono text-[11px] font-bold tracking-wider">
                          {car.plate}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{car.name}</span>
                          <span className="block text-xs text-[#78716C]">{car.status}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-[#A8A29E]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PLACA NÃO ENCONTRADA */}
              {screen === "notFound" && (
                <div className="flex h-full flex-col">
                  <AppHeader title="Buscar veículo" onBack={() => setScreen("home")} />
                  <div className="flex flex-1 flex-col gap-5 px-5 pb-6">
                    <div className="rounded-2xl bg-[#FEF3C7] p-4 ring-1 ring-[#FCD34D]">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                        <div>
                          <p className="font-semibold">Não achamos essa placa</p>
                          <p className="mt-1 text-sm text-[#57534E]">
                            Confira se está certa:{" "}
                            <span className="font-mono font-bold tracking-wider">{plate || VEHICLE.plate}</span>. Carros
                            importados ou emplacados há pouco tempo às vezes ainda não aparecem.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {["Marca", "Modelo", "Ano", "Motor"].map((field, i) => (
                        <div
                          key={field}
                          className="flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 ring-1 ring-[#E7E5E4]"
                        >
                          <span className="text-sm text-[#78716C]">{field}</span>
                          <span className="text-sm font-semibold">
                            {["Chevrolet", "Onix", "2019", "1.0 12V Flex"][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto space-y-2">
                      <PrimaryButton onClick={() => setScreen("vehicle")}>Usar este veículo</PrimaryButton>
                      <button
                        type="button"
                        onClick={() => setScreen("home")}
                        className="h-12 w-full rounded-2xl text-sm font-semibold text-[#1C1917] hover:bg-black/5"
                      >
                        Digitar a placa de novo
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* VEÍCULO + CATEGORIAS */}
              {screen === "vehicle" && (
                <div>
                  <AppHeader title="Escolha o sistema" onBack={() => setScreen("home")} />
                  <div className="space-y-5 px-5 pb-6">
                    <div className="rounded-2xl bg-[#1C1917] p-4 text-white">
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-[#1C1917]">
                          {scenario === "notFound" ? "SEM PLACA" : plate || VEHICLE.plate}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#86EFAC]">
                          <Check className="h-3.5 w-3.5" /> Veículo confirmado
                        </span>
                      </div>
                      <p className="mt-3 text-xl font-bold">{VEHICLE.name}</p>
                      <p className="text-sm text-white/70">{VEHICLE.detail}</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-[#A8A29E] ring-1 ring-[#E7E5E4]">
                      <Search className="h-4 w-4" /> Buscar peça para este carro
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          type="button"
                          key={cat.label}
                          onClick={() => cat.label === "Freios" && setScreen("results")}
                          className={`flex flex-col items-start gap-6 rounded-2xl p-4 text-left ring-1 transition-colors ${
                            cat.label === "Freios"
                              ? "bg-[#FFF1E8] ring-[#E8590C] hover:bg-[#FFE4D1]"
                              : "bg-white ring-[#E7E5E4] opacity-70"
                          }`}
                        >
                          <cat.icon className={`h-6 w-6 ${cat.label === "Freios" ? "text-[#E8590C]" : "text-[#57534E]"}`} />
                          <span className="text-sm font-semibold">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-center text-xs text-[#A8A29E]">Toque em Freios para seguir</p>
                  </div>
                </div>
              )}

              {/* RESULTADOS */}
              {screen === "results" && (
                <div>
                  <AppHeader title="Pastilha de freio dianteira" onBack={() => setScreen("vehicle")} />
                  <div className="space-y-3 px-5 pb-6">
                    <div className="flex items-center justify-between text-xs text-[#78716C]">
                      <span>3 opções servem no seu Onix 1.0 2019</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1C1917]">
                        <Clock className="h-3.5 w-3.5" /> Chega antes
                      </span>
                    </div>
                    {[...parts]
                      .sort((a, b) => a.etaMinutes - b.etaMinutes)
                      .map((p) => (
                        <button
                          type="button"
                          key={p.id}
                          onClick={() => choosePart(p.id)}
                          className="w-full space-y-3 rounded-2xl bg-white p-4 text-left ring-1 ring-[#E7E5E4] transition hover:ring-[#1C1917]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold">{p.brand}</p>
                              <p className="text-xs text-[#78716C]">
                                {p.line} · garantia {p.warranty}
                              </p>
                            </div>
                            <p className="text-lg font-bold tabular-nums">{brl(p.price)}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-1 text-[#166534]">
                              <Check className="h-3 w-3" /> Serve no seu carro
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 ${
                                p.etaMinutes <= 40 ? "bg-[#1C1917] text-white" : "bg-[#F5F5F4] text-[#57534E]"
                              }`}
                            >
                              <Truck className="h-3 w-3" /> chega em {p.eta}
                            </span>
                          </div>
                          <p className={`flex items-center gap-1.5 text-xs ${p.outOfStock ? "text-[#B45309]" : "text-[#78716C]"}`}>
                            <Package className="h-3.5 w-3.5" /> {p.stock}
                          </p>
                          {p.caveat && (
                            <p className="flex items-start gap-1.5 rounded-xl bg-[#FFF1E8] px-3 py-2 text-xs font-medium text-[#9A3412]">
                              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {p.caveat}
                            </p>
                          )}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* CARRINHO / CONFIRMAÇÃO */}
              {screen === "cart" && part && (
                <div className="flex min-h-full flex-col">
                  <AppHeader title="Confirmar pedido" onBack={() => setScreen("results")} />
                  <div className="flex flex-1 flex-col gap-4 px-5 pb-6">
                    <div className="flex items-center gap-3 rounded-2xl bg-[#1C1917] p-4 text-white">
                      <Truck className="h-6 w-6 text-[#FDBA74]" />
                      <div>
                        <p className="text-xs text-white/60">Previsão de chegada</p>
                        <p className="font-bold">
                          {part.eta.replace("~", "")} · motoboy da filial {part.stock.includes("Norte") ? "Norte" : "Centro"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-[#E7E5E4]">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{part.brand}</p>
                          <p className="text-xs text-[#78716C]">{part.line}</p>
                        </div>
                        <p className="font-bold tabular-nums">{brl(part.price)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#78716C]">Jogo (4 peças)</span>
                        <div className="flex items-center gap-1 rounded-full bg-[#F5F5F4] p-1">
                          <button
                            type="button"
                            aria-label="Diminuir quantidade"
                            onClick={() => setQty((q) => Math.max(1, q - 1))}
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-7 text-center font-bold tabular-nums" aria-live="polite">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Aumentar quantidade"
                            onClick={() => setQty((q) => Math.min(5, q + 1))}
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      {part.caveat && (
                        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-[#FFF1E8] p-3 text-xs text-[#9A3412]">
                          <input
                            type="checkbox"
                            checked={caveatOk}
                            onChange={(e) => setCaveatOk(e.target.checked)}
                            className="mt-0.5 h-4 w-4 accent-[#E8590C]"
                          />
                          <span>
                            <strong className="font-semibold">Conferi o chassi.</strong> {part.caveat.replace("Confira: ", "Precisa ser ")}.
                          </span>
                        </label>
                      )}
                    </div>

                    <dl className="space-y-2 rounded-2xl bg-white p-4 text-sm ring-1 ring-[#E7E5E4]">
                      <div className="flex justify-between">
                        <dt className="text-[#78716C]">Carro</dt>
                        <dd className="font-mono font-semibold tracking-wider">{scenario === "notFound" ? "Onix 2019" : plate || VEHICLE.plate}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#78716C]">Pagamento</dt>
                        <dd className="font-semibold">Faturado 28 dias</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#78716C]">Limite disponível</dt>
                        <dd className="font-semibold tabular-nums text-[#166534]">{brl(creditLeft - total)}</dd>
                      </div>
                      <div className="flex justify-between border-t border-[#F5F5F4] pt-2 text-base">
                        <dt className="font-semibold">Total</dt>
                        <dd className="font-bold tabular-nums">{brl(total)}</dd>
                      </div>
                    </dl>

                    {scenario === "offline" && (
                      <p className="flex items-center gap-2 rounded-xl bg-[#FEE2E2] px-3 py-2 text-xs font-medium text-[#991B1B]">
                        <WifiOff className="h-4 w-4 shrink-0" /> Sem conexão agora. Você pode confirmar mesmo assim.
                      </p>
                    )}

                    <div className="mt-auto pt-2">
                      <PrimaryButton onClick={confirmOrder} disabled={!!part.caveat && !caveatOk}>
                        <ShoppingCart className="h-5 w-5" /> Confirmar pedido
                      </PrimaryButton>
                      {part.caveat && !caveatOk && (
                        <p className="mt-2 text-center text-xs text-[#9A3412]">Confirme o chassi para continuar</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* FILA OFFLINE */}
              {screen === "queued" && (
                <div className="flex h-full flex-col items-center justify-center gap-5 px-7 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF3C7]">
                    <WifiOff className="h-7 w-7 text-[#B45309]" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Pedido guardado</h3>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      Você está sem sinal. O pedido ficou salvo neste celular e será enviado sozinho assim que a
                      conexão voltar. Avisamos quando a distribuidora receber.
                    </p>
                  </div>
                  <div className="w-full">
                    <PrimaryButton onClick={() => setScreen("tracking")}>Simular: conexão voltou</PrimaryButton>
                  </div>
                </div>
              )}

              {/* ACOMPANHAMENTO */}
              {screen === "tracking" && part && (
                <div>
                  <AppHeader title="Pedido #48213" />
                  <div className="space-y-5 px-5 pb-6">
                    <div className="rounded-2xl bg-[#DCFCE7] p-4 ring-1 ring-[#86EFAC]">
                      <p className="flex items-center gap-2 font-semibold text-[#166534]">
                        <Check className="h-5 w-5" /> Pedido recebido pela distribuidora
                      </p>
                      <p className="mt-1 text-sm text-[#166534]/80">
                        {part.brand} · {qty} jogo{qty > 1 ? "s" : ""} · {brl(total)}
                      </p>
                    </div>
                    <ol className="space-y-0">
                      {[
                        { t: "Recebido", h: "10:03", done: true },
                        { t: "Separando no estoque", h: "10:05", done: true, current: true },
                        { t: "Saiu para entrega", h: "prev. 10:15", done: false },
                        { t: "Entregue na oficina", h: `prev. ${part.etaMinutes <= 40 ? "10:45" : part.etaMinutes <= 90 ? "11:35" : "12:05"}`, done: false },
                      ].map((s, i, arr) => (
                        <li key={s.t} className="grid grid-cols-[auto_1fr_auto] gap-3">
                          <div className="flex flex-col items-center">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                                s.done ? "bg-[#E8590C] text-white" : "bg-white ring-2 ring-[#E7E5E4]"
                              }`}
                            >
                              {s.done && <Check className="h-3.5 w-3.5" />}
                            </span>
                            {i < arr.length - 1 && <span className={`w-0.5 flex-1 ${s.done ? "bg-[#E8590C]" : "bg-[#E7E5E4]"} min-h-8`} />}
                          </div>
                          <p className={`pb-6 text-sm ${s.current ? "font-bold" : s.done ? "font-medium" : "text-[#A8A29E]"}`}>{s.t}</p>
                          <p className="text-xs tabular-nums text-[#78716C]">{s.h}</p>
                        </li>
                      ))}
                    </ol>
                    <button
                      type="button"
                      className="h-12 w-full rounded-2xl bg-white text-sm font-semibold ring-1 ring-[#E7E5E4] hover:ring-[#1C1917]"
                    >
                      Falar com o balcão sobre este pedido
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Tab bar */}
            <nav className="grid grid-cols-3 border-t border-[#E7E5E4] bg-white px-2 pb-5 pt-2 text-[10px] font-semibold text-[#A8A29E]">
              {[
                { label: "Buscar", icon: Search, active: screen !== "tracking" },
                { label: "Pedidos", icon: Package, active: screen === "tracking" },
                { label: "Oficina", icon: Wrench, active: false },
              ].map((tab) => (
                <span
                  key={tab.label}
                  className={`flex flex-col items-center gap-1 ${tab.active ? "text-[#E8590C]" : ""}`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </span>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
