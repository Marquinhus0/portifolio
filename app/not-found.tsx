import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#0B100E] px-6">
      <div className="max-w-md w-full border border-[#24302B] bg-[#121A17] rounded-sm p-8 space-y-6 text-center shadow-sm">
        <span className="font-mono text-xs text-[#3DDBB0] font-semibold uppercase tracking-widest block">
          Erro 404 // Rota Não Encontrada
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-[#F2F5F3]">
          Página não encontrada
        </h1>
        <p className="text-xs text-[#8C9C95] font-mono leading-relaxed">
          O caminho solicitado não existe ou foi movido na estrutura deste portfólio.
        </p>
        <div className="pt-4 border-t border-[#18211D] flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 bg-[#0E8F73] text-white text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[#10A383] transition-colors rounded-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao início</span>
          </Link>
          <Link
            href="/#projetos"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 border border-[#2C3833] bg-[#0B100E] text-[#F2F5F3] hover:text-[#3DDBB0] hover:border-[#2BB894] text-xs font-mono uppercase tracking-wider transition-colors rounded-sm"
          >
            <span>Ver projetos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
