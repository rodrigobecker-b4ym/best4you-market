'use client'

import { useEffect, useRef } from 'react'
import { Check, X } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const comparisons = [
  {
    topic: 'Custo de franquia',
    best4you: false,
    text4you: 'R$ 0, modelo próprio, sem taxas de franquia',
    franchise: true,
    textFranchise: 'Taxa de entrada + royalties mensais',
  },
  {
    topic: 'Repasse ao condomínio',
    best4you: true,
    text4you: 'Maior repasse do setor',
    franchise: false,
    textFranchise: 'Repasse reduzido para cobrir taxas da franquia',
  },
  {
    topic: 'Preços para moradores',
    best4you: true,
    text4you: 'Preços acessíveis, sem sobrecarga de royalties',
    franchise: false,
    textFranchise: 'Preços mais altos para cobrir a cadeia de franquia',
  },
  {
    topic: 'Mix de produtos',
    best4you: true,
    text4you: 'Personalizado para o perfil do condomínio',
    franchise: false,
    textFranchise: 'Portfólio engessado pela franqueadora',
  },
  {
    topic: 'Atendimento',
    best4you: true,
    text4you: 'Direto com os operadores, resposta em minutos',
    franchise: false,
    textFranchise: 'Suporte via central da franqueadora',
  },
  {
    topic: 'Flexibilidade de contrato',
    best4you: true,
    text4you: 'Contratos personalizados e negociáveis',
    franchise: false,
    textFranchise: 'Contratos padrão da franquia sem flexibilidade',
  },
]

export default function OwnModel() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const targets = section.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="modelo-proprio" ref={sectionRef} className="py-24 lg:py-36 bg-surface-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="reveal flex justify-center mb-5">
            <Badge variant="blue">Diferencial competitivo</Badge>
          </div>
          <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5 text-center">
            Não somos franquia
            <br />
            <span className="text-brand-600">(e isso faz toda a diferença).</span>
          </h2>
          <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed">
            Sem intermediários, sem taxas escondidas. Operamos com modelo próprio para
            oferecer melhores preços, maior repasse e muito mais flexibilidade.
          </p>
        </div>

        {/* Comparison table */}
        <div className="reveal max-w-4xl mx-auto">
          <div className="bg-white border border-surface-200 rounded-3xl overflow-hidden shadow-xl shadow-surface-100">
            {/* Table header */}
            <div className="grid grid-cols-[1fr_auto_auto] lg:grid-cols-[1fr_1fr_1fr] bg-surface-50 border-b border-surface-200 px-6 py-4">
              <div className="text-sm font-semibold text-surface-500">Critério</div>
              <div className="text-sm font-bold text-brand-700 text-center px-4 hidden lg:block">Best4YOU Market</div>
              <div className="text-sm font-semibold text-surface-400 text-center px-4 hidden lg:block">Franquias tradicionais</div>
            </div>

            {/* Mobile header */}
            <div className="grid grid-cols-2 bg-surface-50 border-b border-surface-200 lg:hidden">
              <div className="px-5 py-3 text-sm font-bold text-brand-700 text-center border-r border-surface-200">Best4YOU</div>
              <div className="px-5 py-3 text-sm font-semibold text-surface-400 text-center">Franquia</div>
            </div>

            {comparisons.map((c, i) => (
              <div
                key={c.topic}
                className={`border-b border-surface-100 last:border-0 transition-colors hover:bg-brand-50/30 ${i % 2 === 0 ? '' : 'bg-surface-50/50'}`}
              >
                {/* Desktop */}
                <div className="hidden lg:grid grid-cols-3 px-6 py-5 items-start gap-4">
                  <div>
                    <p className="font-semibold text-surface-700 text-sm">{c.topic}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-emerald-600" />
                    </div>
                    <p className="text-sm text-surface-700 leading-relaxed">{c.text4you}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <X size={12} className="text-red-500" />
                    </div>
                    <p className="text-sm text-surface-400 leading-relaxed">{c.textFranchise}</p>
                  </div>
                </div>

                {/* Mobile */}
                <div className="lg:hidden px-5 py-4">
                  <p className="font-semibold text-surface-700 text-sm mb-3">{c.topic}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={10} className="text-emerald-600" />
                      </div>
                      <p className="text-xs text-surface-700 leading-relaxed">{c.text4you}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                        <X size={10} className="text-red-500" />
                      </div>
                      <p className="text-xs text-surface-400 leading-relaxed">{c.textFranchise}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
