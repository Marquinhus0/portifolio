import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F6F9F7] px-6">
      <div className="max-w-md w-full border border-[#D8E3DD] bg-white rounded-sm p-8 space-y-6 text-center shadow-sm">
        <span className="font-mono text-xs text-[#0A7B64] font-semibold uppercase tracking-widest block">
          Erro 404 // Rota Não Encontrada
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-[#111A16]">
          Página não encontrada
        </h1>
        <p className="text-xs text-[#51635B] font-mono leading-relaxed">
          O caminho solicitado não existe ou foi movido na estrutura deste portfólio.
        </p>
        <div className="pt-4 border-t border-[#ECF3EF] flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 bg-[#0A7B64] text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[#086350] transition-colors rounded-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao início</span>
          </Link>
          <Link
            href="/#projetos"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 border border-[#CBD8D1] bg-[#F6F9F7] text-[#111A16] hover:text-[#0A7B64] hover:border-[#0A7B64] text-xs font-mono uppercase tracking-wider transition-colors rounded-sm"
          >
            <span>Ver projetos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
