'use client'

import { useEffect, useRef } from 'react'
import { DollarSign, TrendingUp, ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const tiers = [
  {
    range: 'Até R$ 25.000',
    rate: '6,5%',
    example: 'R$ 1.625',
    desc: 'Condomínios com faturamento inicial',
    highlight: false,
  },
  {
    range: 'R$ 25k – R$ 35k',
    rate: '7,0%',
    example: 'R$ 2.100',
    desc: 'Condomínios com operação consolidada',
    highlight: true,
  },
  {
    range: 'Acima de R$ 35.000',
    rate: '7,5%',
    example: 'R$ 2.625+',
    desc: 'Condomínios de alta demanda',
    highlight: false,
  },
]

export default function Revenue() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const targets = section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="repasse" ref={sectionRef} className="py-24 lg:py-36 bg-surface-950 overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-700/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-500/10 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <div className="reveal mb-5">
              <Badge variant="dark">Repasse financeiro</Badge>
            </div>
            <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-white mb-5">
              O condomínio{' '}
              <span className="gradient-text">ganha dinheiro</span>{' '}
              todo mês
            </h2>
            <p className="reveal delay-200 text-lg text-white/50 leading-relaxed mb-8">
              Além de toda a conveniência para os moradores, o condomínio recebe um repasse
              financeiro mensal baseado no faturamento do mercado. Quanto mais o mercado vende,
              maior o repasse.
            </p>

            <div className="reveal delay-300 space-y-4">
              {[
                'Repasse calculado sobre o faturamento bruto mensal',
                'Pagamento realizado até o 10º dia útil do mês seguinte',
                'Relatório detalhado enviado junto com o comprovante',
                'Sem taxas ou descontos ocultos',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-600/30 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-brand-400" />
                  </div>
                  <p className="text-white/70 text-sm">{item}</p>
                </div>
              ))}
            </div>

            {/* Highlight example */}
            <div className="reveal delay-400 mt-10 glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp size={18} className="text-brand-400" />
                <span className="text-white/70 text-sm font-medium">Exemplo prático</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Um condomínio com 200 unidades e faturamento de{' '}
                <span className="text-white font-semibold">R$ 30.000/mês</span> recebe{' '}
                <span className="text-brand-400 font-bold text-lg">R$ 2.100</span>{' '}
                todo mês. Em um ano: <span className="text-white font-semibold">R$ 25.200</span>.
              </p>
            </div>
          </div>

          {/* Right — tier cards */}
          <div className="space-y-4">
            {tiers.map((tier, i) => (
              <div
                key={tier.range}
                className={`reveal delay-${i * 150} relative rounded-3xl p-7 transition-all duration-300 ${
                  tier.highlight
                    ? 'bg-brand-600 ring-2 ring-brand-400/50 shadow-2xl shadow-brand-600/40'
                    : 'glass hover:bg-white/12'
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-6">
                    <span className="bg-amber-400 text-surface-900 text-xs font-black px-3 py-1 rounded-full">
                      MAIS COMUM
                    </span>
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign size={14} className={tier.highlight ? 'text-white/70' : 'text-brand-400'} />
                      <span className={`text-sm font-medium ${tier.highlight ? 'text-white/70' : 'text-white/50'}`}>
                        Faturamento mensal
                      </span>
                    </div>
                    <p className={`font-bold text-lg ${tier.highlight ? 'text-white' : 'text-white'}`}>
                      {tier.range}
                    </p>
                    <p className={`text-sm mt-1 ${tier.highlight ? 'text-white/70' : 'text-white/50'}`}>
                      {tier.desc}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-4xl font-black ${tier.highlight ? 'text-white' : 'text-brand-400'}`}>
                      {tier.rate}
                    </div>
                    <div className={`text-sm mt-1 ${tier.highlight ? 'text-white/70' : 'text-white/50'}`}>
                      de repasse
                    </div>
                    <div className={`text-sm font-bold mt-1 ${tier.highlight ? 'text-white' : 'text-white/80'}`}>
                      ≈ {tier.example}/mês
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* CTA below tiers */}
            <a href="#contato" className="block">
              <div className="glass rounded-2xl p-5 flex items-center justify-between group hover:bg-white/12 transition-all cursor-pointer">
                <div>
                  <p className="text-white font-semibold text-sm">Calcule o repasse do seu condomínio</p>
                  <p className="text-white/40 text-xs mt-0.5">Receba uma projeção personalizada gratuitamente</p>
                </div>
                <ArrowRight size={18} className="text-brand-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
