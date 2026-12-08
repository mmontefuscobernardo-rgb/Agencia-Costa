import { ArrowUpRight, MonitorCheck } from 'lucide-react';
import { useState } from 'react';
import { AFFILIATE_CHECKOUT_URL, CURRICULUM_AREAS } from '../data/courseData';

const CCTV_IMAGE = '/src/assets/images/monitoring_cctv_desk_1796766885128.jpg';

export function CurriculumSection() {
  const [activeId, setActiveId] = useState(CURRICULUM_AREAS[0].id);
  const [imageError, setImageError] = useState(false);

  const activeArea =
    CURRICULUM_AREAS.find((area) => area.id === activeId) ?? CURRICULUM_AREAS[0];

  return (
    <section id="conteudo" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-800">Grade Curricular Prática</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              O que você aprende na prática dentro do treinamento
            </h2>
          </div>

          <a
            href={AFFILIATE_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-800"
          >
            <span>Garantir Acesso Completo</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Controle segmentado funcional */}
        <div
          role="tablist"
          aria-label="Áreas do conteúdo programático"
          className="mt-8 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5"
        >
          {CURRICULUM_AREAS.map((area) => {
            const isSelected = area.id === activeArea.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(area.id)}
                className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-800 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {area.label}
              </button>
            );
          })}
        </div>

        {/* Split do modulo selecionado + fotografia operacional */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-900">
                {activeArea.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeArea.description}
              </p>

              <ol className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                {activeArea.lessons.map((lesson) => (
                  <li key={lesson.code} className="flex gap-4 py-4">
                    <span className="font-mono text-sm font-semibold text-blue-800 tabular-nums">
                      {lesson.code}.
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-slate-900 sm:text-base">
                        {lesson.topic}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{lesson.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageError ? (
                <img
                  src={CCTV_IMAGE}
                  alt="Central de monitoramento CFTV com telas de câmeras de segurança, rádio comunicador e terminal de controle"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-slate-100 p-8 text-center">
                  <MonitorCheck className="h-10 w-10 text-blue-800" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-slate-900">
                    Operação de CFTV e Rádio Comunicação
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-slate-200">
                  Treinamento Alinhado à Rotina Real
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white">
                  Aprenda a operar câmeras CFTV, terminais de cadastro, interfones e rádio comunicadores com segurança desde o primeiro dia de trabalho.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
