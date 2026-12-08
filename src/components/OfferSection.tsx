import { ArrowUpRight, Check, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  AFFILIATE_CHECKOUT_URL,
  COURSE_PRICING,
  OFFER_INCLUDES,
  WHATSAPP_CONFIG,
  getWhatsAppUrl,
} from '../data/courseData';

export function OfferSection() {
  return (
    <section id="matricula" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-medium text-blue-800">Matrícula e Investimento</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Garanta as 5 certificações pelo valor de um único curso
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Condição promocional por tempo limitado com liberação imediata na plataforma oficial da HeroSpark.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-300 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Esquerda: O que esta incluso */}
            <div className="border-b border-slate-200 p-7 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Tudo o que você recebe ao confirmar sua inscrição
              </h3>

              <ul className="mt-6 space-y-3.5">
                {OFFER_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                    <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-800 text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900">
                    Garantia Incondicional de {COURSE_PRICING.guaranteeDays} Dias
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Acesse todo o curso e avalie a metodologia. Se não ficar satisfeito dentro de {COURSE_PRICING.guaranteeDays} dias, solicite o reembolso integral sem burocracia.
                  </p>
                </div>
              </div>
            </div>

            {/* Direita: Preco em destaque e CTA HeroSpark */}
            <div className="flex flex-col justify-between bg-slate-50 p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Valor regular:{' '}
                  <span className="font-mono line-through tabular-nums">
                    {COURSE_PRICING.originalPrice}
                  </span>
                </p>

                <div className="mt-4">
                  <p className="text-sm font-medium text-slate-700">Por apenas</p>
                  <p className="mt-1 font-mono text-4xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
                    {COURSE_PRICING.cashPrice}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    <strong className="font-semibold text-blue-900">à vista</strong> no PIX ou boleto, ou{' '}
                    {COURSE_PRICING.installmentsLabel}
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={AFFILIATE_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3.5 text-base font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <span>Garantir Minha Vaga Agora</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/25 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 whitespace-nowrap transition-colors duration-150 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Dúvidas? {WHATSAPP_CONFIG.displayLabel}</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5 text-xs text-slate-500">
                <div className="flex items-center gap-2 font-medium text-slate-700">
                  <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Pagamento 100% seguro via HeroSpark</span>
                </div>
                <p className="mt-1.5 leading-relaxed">
                  Aceita PIX com liberação imediata, cartão de crédito em até 12x e boleto bancário.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
