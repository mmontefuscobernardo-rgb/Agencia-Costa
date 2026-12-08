import { Award, Check } from 'lucide-react';

const CERTIFICATE_BENEFITS = [
  {
    title: 'Amparo Legal em Todo o Território Nacional',
    detail:
      'Emitido em conformidade com a Lei nº 9.394/96 e Decreto Presidencial nº 5.154/04 para cursos livres de qualificação profissional.',
  },
  {
    title: 'Cinco Ocupações e CBOs no Documento',
    detail:
      'Comprova capacitação como Controlador de Acesso, Porteiro, Recepcionista, Fiscal de Piso e Fiscal de Loja para ampliar suas entrevistas.',
  },
  {
    title: 'Download Digital em Alta Resolução',
    detail:
      'Disponível imediatamente após a conclusão dos módulos para imprimir, anexar em currículos digitais ou enviar para empresas de RH.',
  },
  {
    title: 'Vantagem Real na Triagem de Candidatos',
    detail:
      'Empresas terceirizadas e síndicos priorizam candidatos que já dominam livro de ocorrências, triagem e atendimento preventivo.',
  },
];

export function CertificateSection() {
  return (
    <section id="certificado" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Esquerda: Modelo institucional limpo do certificado */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-300 bg-white p-6 sm:p-8">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5 text-blue-900">
                    <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-display text-sm font-bold tracking-tight text-slate-900">
                      Certificado de Qualificação Profissional
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500">
                    Válido no Brasil
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-slate-500">Certificamos para os devidos fins que</p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-900">
                    [Nome Completo do Aluno]
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Concluiu com aproveitamento o treinamento profissionalizante{' '}
                    <strong className="font-semibold text-slate-900">
                      Formação 5 em 1 em Portaria e Controle de Acesso
                    </strong>
                    , habilitando-se para as rotinas operacionais das seguintes ocupações:
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2 border-t border-b border-slate-200 py-4 text-xs text-slate-700 sm:grid-cols-2">
                    <div className="flex items-center justify-between gap-2">
                      <span>Controlador de Acesso</span>
                      <span className="font-mono text-slate-500">5174-10</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>Porteiro Patrimonial</span>
                      <span className="font-mono text-slate-500">5174-10</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>Recepcionista</span>
                      <span className="font-mono text-slate-500">4221-05</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span>Fiscal de Piso e Loja</span>
                      <span className="font-mono text-slate-500">5174-20</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
                    <span>Base Legal: Lei nº 9.394/96 · Decreto nº 5.154/04</span>
                    <span className="font-mono font-medium text-slate-700">
                      Emissão Digital Verificável
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direita: Explicacao e validade */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-blue-800">Certificação Profissional</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Certificado incluído sem taxas extras para fortalecer seu currículo
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Ao finalizar as aulas, você gera seu certificado diretamente na área do aluno, pronto para apresentar em entrevistas de emprego, agências de recrutamento e processos seletivos de portaria e segurança privada.
            </p>

            <ul className="mt-8 space-y-5">
              {CERTIFICATE_BENEFITS.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-slate-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
