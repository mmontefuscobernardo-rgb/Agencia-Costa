import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { AFFILIATE_CHECKOUT_URL, COURSE_PRICING } from '../data/courseData';

const HERO_IMAGE = '/src/assets/images/hero_access_control_1796766882998.jpg';

const KEY_METRICS = [
  {
    value: '05',
    label: 'Certificações Integradas',
    detail: 'Portaria, Controle de Acesso, Recepção e Fiscalização',
  },
  {
    value: '100%',
    label: 'Ensino Online Imediato',
    detail: 'Estude pelo celular ou computador no seu ritmo',
  },
  {
    value: 'Nacional',
    label: 'Validade em Todo o Brasil',
    detail: 'Baseado nos códigos oficiais da CBO e Lei 9.394/96',
  },
  {
    value: '07 Dias',
    label: 'Garantia Incondicional',
    detail: 'Teste todo o treinamento com reembolso integral',
  },
];

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="topo" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Proposta de valor e acao */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Capacitação Profissional</span>
              <span aria-hidden="true">·</span>
              <span>5 Funções em 1 Matrícula</span>
              <span aria-hidden="true">·</span>
              <span>Certificado Nacional</span>
            </div>

            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900">
              Qualificação completa em Portaria e Controle de Acesso
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Prepare-se para atuar com segurança em condomínios, empresas, hospitais e grandes eventos. Conquiste cinco habilitações profissionais reconhecidas no mercado em um único treinamento prático e objetivo.
            </p>

            {/* Ancora de preco + CTA unico primario */}
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
              <a
                href={AFFILIATE_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                <span>Fazer Matrícula Agora</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#formacoes"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                Ver as 5 Certificações
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-slate-200 pt-5 text-sm text-slate-600">
              <span>
                Investimento promocional:{' '}
                <strong className="font-mono text-base font-bold text-blue-800 tabular-nums">
                  {COURSE_PRICING.cashPrice} à vista
                </strong>{' '}
                <span className="text-slate-400 line-through tabular-nums">
                  ({COURSE_PRICING.originalPrice})
                </span>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                |
              </span>
              <span>ou {COURSE_PRICING.installmentsLabel}</span>
            </div>
          </div>

          {/* Coluna Direita: Fotografia editorial institucional */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:min-h-[460px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Controladora de acesso uniformizada realizando credenciamento de visitante em recepção corporativa moderna"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <ShieldCheck className="h-12 w-12 text-blue-800" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-slate-900">
                    Controle de Acesso e Segurança Patrimonial
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-slate-600">
                    Formação prática alinhada às exigências reais de condomínios e empresas.
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-slate-200">
                  Operação Padrão · Recepção e Controle de Fluxo
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Da triagem de visitantes ao monitoramento preventivo de perímetros
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa de indicadores em largura total abaixo do split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((item) => (
            <div key={item.label} className="bg-slate-50 px-6 py-5">
              <p className="font-mono text-2xl font-semibold tracking-tight text-blue-900 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-900">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
