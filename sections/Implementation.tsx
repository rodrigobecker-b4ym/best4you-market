'use client'

import { useEffect, useRef } from 'react'
import { MapPin, LayoutDashboard, FileText, Users, PenLine, Wrench, Zap } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const steps = [
  {
    icon: MapPin,
    title: 'Visita técnica',
    desc: 'Nossa equipe visita o condomínio para avaliar o espaço disponível, infraestrutura elétrica e melhores pontos de instalação.',
    phase: 'Semana 1',
  },
  {
    icon: LayoutDashboard,
    title: 'Definição do local',
    desc: 'Junto ao síndico, definimos o local ideal: hall, salão de festas, área de lazer ou espaço dedicado.',
    phase: 'Semana 1',
  },
  {
    icon: FileText,
    title: 'Proposta personalizada',
    desc: 'Apresentamos uma proposta comercial completa com lay-out do mercado, mix de produtos e projeção de repasse.',
    phase: 'Semana 1–2',
  },
  {
    icon: Users,
    title: 'Aprovação do condomínio',
    desc: 'Auxiliamos na apresentação para os moradores em assembleia, com todo o material de apoio necessário.',
    phase: 'Semana 2–3',
  },
  {
    icon: PenLine,
    title: 'Assinatura do contrato',
    desc: 'Contrato claro, sem pegadinhas. Todas as condições comerciais, responsabilidades e garantias documentadas.',
    phase: 'Semana 3',
  },
  {
    icon: Wrench,
    title: 'Instalação',
    desc: 'Nossa equipe realiza toda a instalação dos equipamentos com o mínimo de interferência na rotina do condomínio.',
    phase: 'Semana 4–5',
  },
  {
    icon: Zap,
    title: 'Operação iniciada',
    desc: 'Mercado aberto, moradores cadastrados, sistema ativo. Em poucas semanas, o condomínio já está recebendo o repasse.',
    phase: 'Semana 5–6',
  },
]

export default function Implementation() {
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
    <section id="implantacao" ref={sectionRef} className="py-24 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="reveal flex justify-center mb-5">
            <Badge variant="blue">Processo de implantação</Badge>
          </div>
          <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5">
            Da visita técnica ao{' '}
            <span className="text-brand-600">mercado operando</span>
            {' '}em semanas
          </h2>
          <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed">
            Cuidamos de todo o processo. O síndico só precisa aprovar. Nós fazemos o resto.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 lg:-translate-x-px" />

          <div className="flex flex-col gap-0">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0
              return (
                <div
                  key={step.title}
                  className={`reveal delay-${i * 100} relative flex items-start gap-6 pb-8 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-0`}
                >
                  {/* Dot on the line */}
                  <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-brand-600 border-4 border-white shadow-md lg:-translate-x-2 z-10 top-3" />

                  {/* Content — desktop alternating, mobile always right */}
                  <div className={`pl-16 lg:pl-0 flex-1 lg:flex ${isEven ? 'lg:justify-end lg:pr-12' : 'lg:col-start-2 lg:pl-12'}`}>
                    <div
                      className={`bg-surface-50 hover:bg-white border border-surface-200 hover:border-brand-200 hover:shadow-lg rounded-2xl p-6 max-w-sm transition-all duration-300 ${!isEven ? 'lg:col-start-2' : ''}`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-brand-100 flex items-center justify-center">
                          <step.icon size={16} className="text-brand-600" />
                        </div>
                        <span className="text-xs font-bold text-brand-600 bg-brand-100 rounded-full px-2.5 py-0.5">
                          {step.phase}
                        </span>
                      </div>
                      <h3 className="font-bold text-surface-900 text-base mb-2">{step.title}</h3>
                      <p className="text-surface-500 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Empty column for desktop alternating layout */}
                  {isEven && <div className="hidden lg:block" />}
                  {!isEven && <div className="hidden lg:block lg:row-start-1 lg:col-start-1" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
