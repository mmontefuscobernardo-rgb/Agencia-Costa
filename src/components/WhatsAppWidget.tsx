import { MessageCircle, Send, X } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_CONFIG, WHATSAPP_TOPICS, getWhatsAppUrl } from '../data/courseData';

interface WhatsAppWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function WhatsAppWidget({ isOpen, onToggle, onClose }: WhatsAppWidgetProps) {
  const [customMessage, setCustomMessage] = useState('');

  const effectiveMessage = customMessage.trim() || WHATSAPP_CONFIG.defaultMessage;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Atendimento direto via WhatsApp"
          className="mb-3 w-[min(calc(100vw-2rem),340px)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-emerald-700 px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-semibold">Atendimento ao Aluno</p>
              <p className="font-mono text-xs text-emerald-100">
                WhatsApp {WHATSAPP_CONFIG.formattedPhone}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar janela de atendimento"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-emerald-100 transition-colors hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4">
            <p className="text-xs font-medium text-slate-600">
              Escolha um assunto rápido para iniciar a conversa:
            </p>

            <div className="mt-2.5 flex flex-col gap-2">
              {WHATSAPP_TOPICS.map((topic) => (
                <a
                  key={topic.id}
                  href={getWhatsAppUrl(topic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-medium text-slate-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50"
                >
                  {topic.label}
                </a>
              ))}
            </div>

            <div className="mt-3 border-t border-slate-100 pt-3">
              <label htmlFor="whatsapp-custom-msg" className="sr-only">
                Escreva sua dúvida
              </label>
              <div className="flex gap-2">
                <input
                  id="whatsapp-custom-msg"
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Ou digite sua dúvida..."
                  className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
                />
                <a
                  href={getWhatsAppUrl(effectiveMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enviar mensagem no WhatsApp"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-700"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={WHATSAPP_CONFIG.displayLabel}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-700 px-4 text-sm font-semibold text-white shadow-md whitespace-nowrap transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{WHATSAPP_CONFIG.displayLabel}</span>
        <span className="sm:hidden">WhatsApp</span>
      </button>
    </div>
  );
}
