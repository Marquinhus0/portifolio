"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  FileText,
  Briefcase,
  Sparkles,
  Send,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const TOPICS = {
  pt: [
    "Oportunidade Product Designer (CLT / PJ)",
    "Projeto B2B / ERP",
    "Consultoria UX / Design System",
    "Outro Assunto",
  ],
  en: [
    "Product Designer Role (Full-Time / Contract)",
    "B2B / ERP Product Project",
    "UX / Design System Advisory",
    "Other Inquiry",
  ],
};

const WORK_MODELS = {
  pt: ["Remoto", "Híbrido", "Escopo Fechado"],
  en: ["Remote", "Hybrid", "Fixed Scope"],
};

export default function ContactPageClient() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const topics = TOPICS[locale];
  const models = WORK_MODELS[locale];

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [topicIdx, setTopicIdx] = useState(0);
  const [modelIdx, setModelIdx] = useState(0);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "sending" }
    | { status: "sent" }
    | { status: "fallback"; note: string }
    | { status: "error"; note: string }
  >({ status: "idle" });

  const topic = topics[topicIdx] || topics[0];
  const workModel = models[modelIdx] || models[0];
  const email = "marcuszhrt@gmail.com";

  const compiledSubject = useMemo(() => {
    const companyPart = company.trim() ? ` - ${company.trim()}` : "";
    return `[Portfólio] ${topic} (${workModel})${companyPart}`;
  }, [topic, workModel, company]);

  const compiledBody = useMemo(() => {
    const lines = [
      isEn ? `Hi Marcus,` : `Olá Marcus,`,
      ``,
      `${isEn ? "Topic" : "Motivo do contato"}: ${topic}`,
      `${isEn ? "Format" : "Formato"}: ${workModel}`,
    ];
    if (senderName.trim()) lines.push(`${isEn ? "Name" : "Nome"}: ${senderName.trim()}`);
    if (senderEmail.trim()) lines.push(`${isEn ? "Reply email" : "E-mail"}: ${senderEmail.trim()}`);
    if (company.trim()) lines.push(`${isEn ? "Company / Team" : "Empresa / Time"}: ${company.trim()}`);
    lines.push(``);
    lines.push(
      message.trim()
        ? message.trim()
        : isEn
        ? `I'd like to discuss ${topic.toLowerCase()} (${workModel.toLowerCase()}).`
        : `Gostaria de conversar sobre ${topic.toLowerCase()} em formato ${workModel.toLowerCase()}.`
    );
    return lines.join("\n");
  }, [isEn, topic, workModel, senderName, senderEmail, company, message]);

  const mailtoHref = useMemo(() => {
    return `mailto:${email}?subject=${encodeURIComponent(compiledSubject)}&body=${encodeURIComponent(compiledBody)}`;
  }, [email, compiledSubject, compiledBody]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyBrief = () => {
    navigator.clipboard.writeText(`${isEn ? "Subject" : "Assunto"}: ${compiledSubject}\n\n${compiledBody}`);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  const handleDirectSend = async () => {
    if (!senderEmail.trim() && !message.trim() && !senderName.trim()) {
      setSubmitState({
        status: "error",
        note: isEn
          ? "Add your reply email or a short message before sending directly."
          : "Informe seu e-mail de retorno ou escreva um contexto rápido antes de enviar.",
      });
      return;
    }

    setSubmitState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          workModel,
          senderName,
          senderEmail,
          company,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSubmitState({ status: "sent" });
        return;
      }
      if (data.fallbackRequired) {
        setSubmitState({
          status: "fallback",
          note: isEn
            ? "Direct server relay is not configured yet. Use “Email App” or “Copy Brief” right below."
            : "O envio direto pelo servidor ainda não está ativo. Use “App de E-mail” ou “Copiar Briefing” logo abaixo.",
        });
        return;
      }
      setSubmitState({
        status: "error",
        note:
          data.message ||
          (isEn ? "Could not validate the form fields." : "Verifique os campos preenchidos e tente novamente."),
      });
    } catch {
      setSubmitState({
        status: "fallback",
        note: isEn
          ? "Network unavailable. Use “Email App” or “Copy Brief” below."
          : "Sem resposta da API. Use “App de E-mail” ou “Copiar Briefing” abaixo.",
      });
    }
  };

  return (
    <div className="py-16 md:py-24 bg-[#0B100E] text-[#F2F5F3] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#24302B] pb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#3DDBB0] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0E8F73]" />
            <span>{isEn ? "Get in Touch" : "Fale Comigo"}</span>
          </span>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#F2F5F3] leading-none">
            {isEn ? "Contact" : "Contato"}
          </h1>
          <p className="text-base sm:text-xl text-[#BCC8C2] leading-relaxed pt-1">
            {isEn
              ? "Available for Product Designer roles, B2B SaaS & ERP product squads, and complex enterprise management systems."
              : "Disponível para oportunidades como Product Designer, projetos de UX para softwares de gestão (ERP), plataformas SaaS B2B e sistemas corporativos complexos."}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Briefing Composer */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-sm border border-[#24302B] bg-[#121A17] space-y-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#18211D] pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#3DDBB0] font-semibold flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#3DDBB0]" />
                  <span>{isEn ? "Quick Brief & Direct Send" : "Briefing Rápido & Envio Direto"}</span>
                </span>
                <span className="text-xs font-mono text-[#F2F5F3] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0E8F73]" />
                  <span>{isEn ? "Fast response" : "Resposta rápida"}</span>
                </span>
              </div>

              {/* Topic Selector */}
              <div className="space-y-2.5">
                <span className="text-[11px] font-mono text-[#8C9C95] font-semibold uppercase tracking-widest block">
                  {isEn ? "01. Inquiry Goal" : "01. Objetivo do contato"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {topics.map((item, idx) => {
                    const active = topicIdx === idx;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopicIdx(idx)}
                        className={`px-3 py-2 text-xs font-mono transition-colors border rounded-sm ${
                          active
                            ? "bg-[#0F2A22] border-[#2BB894] text-[#3DDBB0] font-semibold"
                            : "bg-[#0B100E] border-[#24302B] text-[#BCC8C2] hover:border-[#2BB894]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Work Model Selector */}
              <div className="space-y-2.5">
                <span className="text-[11px] font-mono text-[#8C9C95] font-semibold uppercase tracking-widest block">
                  {isEn ? "02. Work Model" : "02. Modelo / Disponibilidade"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {models.map((model, idx) => {
                    const active = modelIdx === idx;
                    return (
                      <button
                        key={model}
                        type="button"
                        onClick={() => setModelIdx(idx)}
                        className={`px-3 py-1.5 text-xs font-mono transition-colors border rounded-sm ${
                          active
                            ? "bg-[#0E8F73] text-white border-[#F2F5F3] font-semibold"
                            : "bg-[#0B100E] border-[#24302B] text-[#BCC8C2] hover:border-[#2BB894]"
                        }`}
                      >
                        {model}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Context Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-[11px] font-mono text-[#8C9C95] font-semibold uppercase tracking-wider block">
                    {isEn ? "Your Name" : "Seu Nome"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={isEn ? "e.g. Alex Morgan" : "Ex: Ana Paula"}
                    className="w-full px-3.5 py-2.5 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-sm text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-reply-email" className="text-[11px] font-mono text-[#8C9C95] font-semibold uppercase tracking-wider block">
                    {isEn ? "Your Email" : "Seu E-mail"}
                  </label>
                  <input
                    id="contact-reply-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={isEn ? "alex@company.com" : "ana@empresa.com"}
                    className="w-full px-3.5 py-2.5 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-sm text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="text-[11px] font-mono text-[#8C9C95] font-semibold uppercase tracking-wider block">
                    {isEn ? "Company / Team" : "Empresa / Time"}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isEn ? "Product Team" : "Time de Produto"}
                    className="w-full px-3.5 py-2.5 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-sm text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-[11px] font-mono text-[#8C9C95] font-semibold uppercase tracking-wider block">
                  {isEn ? "03. Quick Context" : "03. Contexto rápido"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isEn
                      ? "Share the role, product scope, or best time for a quick chat..."
                      : "Compartilhe brevemente a vaga, escopo do produto ou melhor horário para conversarmos..."
                  }
                  className="w-full px-3.5 py-3 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-sm text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors resize-none"
                />
              </div>

              {/* Status Feedback Banner */}
              {submitState.status === "sent" && (
                <div className="p-3.5 border border-[#2BB894] bg-[#0F2A22] text-[#3DDBB0] text-xs font-mono font-semibold flex items-center gap-2 rounded-sm">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    {isEn
                      ? "Message delivered directly! I'll reply shortly."
                      : "Mensagem enviada diretamente! Retorno em breve."}
                  </span>
                </div>
              )}
              {(submitState.status === "fallback" || submitState.status === "error") && (
                <div className="p-3.5 border border-[#D97706] bg-[#3A2A0A] text-[#FCD34D] text-xs font-mono flex items-start gap-2 leading-relaxed rounded-sm">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F59E0B]" />
                  <span>{submitState.note}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDirectSend}
                  disabled={submitState.status === "sending"}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0E8F73] text-white font-semibold text-xs font-mono uppercase tracking-wider hover:bg-[#10A383] disabled:opacity-60 transition-colors rounded-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {submitState.status === "sending"
                      ? isEn
                        ? "Sending..."
                        : "Enviando..."
                      : isEn
                      ? "Send Directly"
                      : "Enviar Direto"}
                  </span>
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0E8F73] text-white font-medium text-xs font-mono uppercase tracking-wider hover:bg-[#10A383] transition-colors rounded-sm"
                >
                  <span>{isEn ? "Email App" : "App de E-mail"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0B100E] border border-[#2C3833] hover:border-[#2BB894] text-[#F2F5F3] font-mono text-xs uppercase tracking-wider transition-colors rounded-sm"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="w-4 h-4 text-[#3DDBB0]" />
                      <span className="text-[#3DDBB0] font-semibold">
                        {isEn ? "Copied!" : "Copiado!"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{isEn ? "Copy Brief" : "Copiar Briefing"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Direct Channels & Quick Shortcuts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-sm border border-[#24302B] bg-[#121A17] space-y-5 shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-[#3DDBB0] font-semibold block border-b border-[#18211D] pb-4">
                {isEn ? "Direct Channel" : "Canal Direto"}
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#0B100E] border border-[#24302B] rounded-sm text-sm font-mono text-[#F2F5F3]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-[#3DDBB0] shrink-0" />
                  <span className="truncate font-medium">{email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-[#121A17] border border-[#2C3833] hover:border-[#2BB894] text-xs font-mono uppercase tracking-wider text-[#F2F5F3] transition-colors rounded-sm shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3DDBB0]" />
                      <span className="text-[#3DDBB0] font-semibold">
                        {isEn ? "Copied!" : "Copiado!"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isEn ? "Copy" : "Copiar"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3 pt-1">
                <a
                  href="https://linkedin.com/in/marcusritta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] rounded-sm transition-all group"
                >
                  <div className="space-y-0.5">
                    <span className="text-sm font-semibold text-[#F2F5F3] block group-hover:text-[#3DDBB0] transition-colors">
                      LinkedIn
                    </span>
                    <span className="text-xs font-mono text-[#8C9C95]">/in/marcusritta</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C9C95] group-hover:text-[#3DDBB0] transition-colors" />
                </a>

                <Link
                  href="/resume"
                  className="flex items-center justify-between p-4 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] rounded-sm transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#3DDBB0]" />
                    <div className="space-y-0.5">
                      <span className="text-sm font-semibold text-[#F2F5F3] block group-hover:text-[#3DDBB0] transition-colors">
                        {isEn ? "Full Resume & PDF" : "Currículo Completo & PDF"}
                      </span>
                      <span className="text-xs font-mono text-[#8C9C95]">
                        {isEn
                          ? "Experience, education, and print-ready sheet"
                          : "Experiência, formação e versão para impressão"}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C9C95] group-hover:text-[#3DDBB0] transition-colors" />
                </Link>

                <Link
                  href="/work/erp-enterprise-redesign"
                  className="flex items-center justify-between p-4 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] rounded-sm transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-[#3DDBB0]" />
                    <div className="space-y-0.5">
                      <span className="text-sm font-semibold text-[#F2F5F3] block group-hover:text-[#3DDBB0] transition-colors">
                        {isEn ? "ALFA ERP Real Case & Studies" : "Case Real ALFA ERP & Estudos"}
                      </span>
                      <span className="text-xs font-mono text-[#8C9C95]">
                        ALFA ERP (NDA-Safe), SupplyHub, Flow CRM, FRAME &amp; PULSE
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C9C95] group-hover:text-[#3DDBB0] transition-colors" />
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-sm border border-[#2BB894]/30 bg-[#0F2A22]/60 font-mono text-xs text-[#F2F5F3] space-y-2">
              <span className="text-[#3DDBB0] font-bold uppercase tracking-wider block">
                {isEn ? "[Availability Status]" : "[Status de Disponibilidade]"}
              </span>
              <p className="leading-relaxed">
                {isEn
                  ? "Open to full-time or contract Product Designer roles (remote or hybrid) for B2B SaaS, ERP, and enterprise software teams."
                  : "Aberto a propostas CLT ou PJ (remoto ou híbrido) para atuação como Product Designer em empresas de tecnologia, SaaS B2B e ERP."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
