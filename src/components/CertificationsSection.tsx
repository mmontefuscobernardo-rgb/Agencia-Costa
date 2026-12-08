import { Building2 } from 'lucide-react';
import { useState } from 'react';
import { CERTIFICATION_ROLES } from '../data/courseData';

const GATEHOUSE_IMAGE = '/src/assets/images/condo_gatehouse_modern_1796766883653.jpg';

export function CertificationsSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="formacoes" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-blue-800">
            Múltiplas Portas de Entrada no Mercado
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Uma única formação que habilita você para cinco cargos estratégicos
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Em vez de investir em cinco cursos separados, você domina todo o ciclo operacional da portaria moderna e sai preparado para concorrer às vagas com maior volume de contratação no país.
          </p>
        </div>

        {/* Grade Bento Assimétrica */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATION_ROLES.map((role, idx) => {
            const spanClass = idx === 0 ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={role.index}
                className={`${spanClass} flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-7`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-slate-700">
                      Formação {role.index}
                    </span>
                    <span className="font-mono font-medium text-blue-800">{role.cbo}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-slate-900">
                    {role.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {role.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Onde atuar: </span>
                  {role.workplaces.join(' · ')}
                </div>
              </article>
            );
          })}

          {/* Bloco visual de contexto arquitetonico fechando a composicao de 6 celulas */}
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 lg:col-span-2">
            {!imageError ? (
              <img
                src={GATEHOUSE_IMAGE}
                alt="Guarita moderna de condomínio residencial e empresarial com controle de cancela"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-64 w-full object-cover lg:h-full lg:min-h-[240px]"
              />
            ) : (
              <div className="flex h-64 flex-col items-center justify-center bg-slate-800 p-8 text-center text-white lg:h-full">
                <Building2 className="h-10 w-10 text-blue-300" aria-hidden="true" />
                <p className="mt-3 font-display text-base font-semibold">
                  Condomínios, Empresas, Indústrias e Varejo
                </p>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-transparent p-6 sm:p-8 flex flex-col justify-end">
              <p className="text-xs font-medium text-slate-200">
                Empregabilidade Contínua · 24 horas
              </p>
              <h3 className="mt-1.5 max-w-md font-display text-xl font-semibold text-white">
                Setor com alta demanda em turnos diurnos, noturnos e escalas 12x36
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-200">
                Condomínios residenciais, torres comerciais, hospitais e centros logísticos exigem profissionais capacitados e certificados antes da contratação.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
