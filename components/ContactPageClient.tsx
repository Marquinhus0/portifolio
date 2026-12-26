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
  Send,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const TOPICS = {
  pt: [
    "Vaga de Product Designer",
    "Projeto B2B / ERP",
    "Consultoria UX / Design System",
    "Outro assunto",
  ],
  en: [
    "Product Designer Role (Full-Time / Contract)",
    "B2B / ERP Product Project",
    "UX / Design System Advisory",
    "Other Inquiry",
  ],
};

const WORK_MODELS = {
  pt: ["Remoto", "Híbrido", "Escopo fechado"],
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
    if (company.trim()) lines.push(`${isEn ? "Company" : "Empresa"}: ${company.trim()}`);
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
            ? "Direct server relay is not configured yet. Use “Use my email app” or “Copy text” right below."
            : "O envio direto pelo servidor ainda não está ativo. Use “Usar meu e-mail” ou “Copiar texto” logo abaixo.",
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
          ? "Network unavailable. Use “Use my email app” or “Copy text” below."
          : "Sem resposta da API. Use “Usar meu e-mail” ou “Copiar texto” abaixo.",
      });
    }
  };

  return (
    <div className="py-16 md:py-24 bg-[#0B100E] text-[#F2F5F3] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
        <header className="max-w-3xl space-y-5">
          <p className="flex items-center gap-3 text-sm font-medium text-[#3DDBB0]">
            <span className="h-px w-8 bg-[#3A4A43]" aria-hidden />
            {isEn ? "Get in touch" : "Fale comigo"}
          </p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            {isEn ? "Contact" : "Contato"}
          </h1>
          <p className="text-lg leading-relaxed text-[#BCC8C2]">
            {isEn
              ? "Open to full-time or contract Product Designer roles, remote or hybrid, in B2B SaaS, ERP and business software teams."
              : "Aberto a vagas de Product Designer, CLT ou PJ, remoto ou híbrido, em times de SaaS B2B, ERP e sistemas de gestão."}
          </p>
        </header>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Briefing Composer */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl border border-[#24302B] bg-[#121A17] p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight text-[#F2F5F3]">
                {isEn ? "Send a message" : "Envie uma mensagem"}
              </h2>

              {/* Topic Selector */}
              <div className="space-y-2.5">
                <span className="block text-sm font-medium text-[#BCC8C2]">
                  {isEn ? "What is it about?" : "Qual é o assunto?"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {topics.map((item, idx) => {
                    const active = topicIdx === idx;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTopicIdx(idx)}
                        className={`px-4 py-2 text-sm transition-colors border rounded-full ${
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
                <span className="block text-sm font-medium text-[#BCC8C2]">
                  {isEn ? "Work model" : "Modelo de trabalho"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {models.map((model, idx) => {
                    const active = modelIdx === idx;
                    return (
                      <button
                        key={model}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setModelIdx(idx)}
                        className={`px-4 py-2 text-sm transition-colors border rounded-full ${
                          active
                            ? "bg-[#0F2A22] border-[#2BB894] text-[#3DDBB0] font-semibold"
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
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#BCC8C2]">
                    {isEn ? "Your name" : "Seu nome"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={isEn ? "e.g. Alex Morgan" : "Ex: Ana Paula"}
                    className="w-full px-3.5 py-2.5 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-xl text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-reply-email" className="block text-sm font-medium text-[#BCC8C2]">
                    {isEn ? "Your email" : "Seu e-mail"}
                  </label>
                  <input
                    id="contact-reply-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={isEn ? "alex@company.com" : "ana@empresa.com"}
                    className="w-full px-3.5 py-2.5 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-xl text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-company" className="block text-sm font-medium text-[#BCC8C2]">
                    {isEn ? "Company" : "Empresa"}
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isEn ? "Company name" : "Nome da empresa"}
                    className="w-full px-3.5 py-2.5 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-xl text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#BCC8C2]">
                  {isEn ? "Message" : "Mensagem"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isEn
                      ? "Tell me about the role, the product or a good time to talk"
                      : "Conte sobre a vaga, o produto ou um bom horário para conversar"
                  }
                  className="w-full px-3.5 py-3 bg-[#0B100E] border border-[#2C3833] focus:border-[#2BB894] focus:bg-[#121A17] rounded-xl text-sm text-[#F2F5F3] placeholder:text-[#8C9C95]/60 outline-none transition-colors resize-none"
                />
              </div>

              {/* Status Feedback Banner */}
              {submitState.status === "sent" && (
                <div className="p-3.5 border border-[#2BB894] bg-[#0F2A22] text-[#3DDBB0] text-xs font-semibold flex items-center gap-2 rounded-xl">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    {isEn
                      ? "Message sent. I'll reply by email."
                      : "Mensagem enviada. Respondo por e-mail."}
                  </span>
                </div>
              )}
              {(submitState.status === "fallback" || submitState.status === "error") && (
                <div className="p-3.5 border border-[#D97706] bg-[#3A2A0A] text-[#FCD34D] text-xs flex items-start gap-2 leading-relaxed rounded-xl">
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
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0E8F73] text-white font-semibold text-xs  hover:bg-[#10A383] disabled:opacity-60 transition-colors rounded-xl"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {submitState.status === "sending"
                      ? isEn
                        ? "Sending..."
                        : "Enviando..."
                      : isEn
                      ? "Send message"
                      : "Enviar mensagem"}
                  </span>
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0B100E] border border-[#2C3833] hover:border-[#2BB894] text-[#F2F5F3] font-medium text-xs  transition-colors rounded-xl"
                >
                  <span>{isEn ? "Use my email app" : "Usar meu e-mail"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0B100E] border border-[#2C3833] hover:border-[#2BB894] text-[#F2F5F3] text-xs transition-colors rounded-xl"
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
                      <span>{isEn ? "Copy text" : "Copiar texto"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Direct Channels & Quick Shortcuts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-[#24302B] bg-[#121A17] p-6 sm:p-8 space-y-5 shadow-sm">
              <span className="block text-xl font-semibold tracking-tight text-[#F2F5F3]">
                {isEn ? "Direct channels" : "Canais diretos"}
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#0B100E] border border-[#24302B] rounded-xl text-sm text-[#F2F5F3]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-[#3DDBB0] shrink-0" />
                  <span className="truncate font-medium">{email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-[#121A17] border border-[#2C3833] hover:border-[#2BB894] text-xs  text-[#F2F5F3] transition-colors rounded-xl shrink-0"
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
                  className="flex items-center justify-between p-4 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] rounded-xl transition-all group"
                >
                  <div className="space-y-0.5">
                    <span className="text-sm font-semibold text-[#F2F5F3] block group-hover:text-[#3DDBB0] transition-colors">
                      LinkedIn
                    </span>
                    <span className="text-xs text-[#8C9C95]">/in/marcusritta</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C9C95] group-hover:text-[#3DDBB0] transition-colors" />
                </a>

                <Link
                  href="/resume"
                  className="flex items-center justify-between p-4 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] rounded-xl transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#3DDBB0]" />
                    <div className="space-y-0.5">
                      <span className="text-sm font-semibold text-[#F2F5F3] block group-hover:text-[#3DDBB0] transition-colors">
                        {isEn ? "Full resume and PDF" : "Currículo completo e PDF"}
                      </span>
                      <span className="text-xs text-[#8C9C95]">
                        {isEn
                          ? "Experience, education and print version"
                          : "Experiência, formação e versão para impressão"}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C9C95] group-hover:text-[#3DDBB0] transition-colors" />
                </Link>

                <Link
                  href="/work"
                  className="flex items-center justify-between p-4 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] rounded-xl transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-[#3DDBB0]" />
                    <div className="space-y-0.5">
                      <span className="text-sm font-semibold text-[#F2F5F3] block group-hover:text-[#3DDBB0] transition-colors">
                        {isEn ? "All projects" : "Todos os projetos"}
                      </span>
                      <span className="text-xs text-[#8C9C95]">
                        {isEn ? "ALFA ERP case and five independent studies" : "Case ALFA ERP e cinco estudos autorais"}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8C9C95] group-hover:text-[#3DDBB0] transition-colors" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
