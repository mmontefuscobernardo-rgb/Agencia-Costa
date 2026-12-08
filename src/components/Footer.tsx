import { AFFILIATE_CHECKOUT_URL, WHATSAPP_CONFIG, getWhatsAppUrl } from '../data/courseData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold text-slate-900">Portaria 5 em 1</p>
            <p className="mt-1 text-xs text-slate-500">
              Capacitação Profissional em Portaria, Controle de Acesso, Recepção e Fiscalização
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-6 text-sm text-slate-600"
          >
            <a href="#formacoes" className="hover:text-slate-900">
              Formações
            </a>
            <a href="#conteudo" className="hover:text-slate-900">
              Conteúdo
            </a>
            <a href="#certificado" className="hover:text-slate-900">
              Certificado
            </a>
            <a href="#duvidas" className="hover:text-slate-900">
              Dúvidas
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-800 hover:text-emerald-900"
            >
              {WHATSAPP_CONFIG.displayLabel}
            </a>
            <a
              href={AFFILIATE_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-800 hover:text-blue-900"
            >
              Matrícula Oficial
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} Divulgação Autorizada · Curso 5 em 1 de Portaria e Controle de Acesso.
          </p>
          <p>
            Matrícula e emissão de acesso processadas com segurança pela plataforma HeroSpark.
          </p>
        </div>
      </div>
    </footer>
  );
}
