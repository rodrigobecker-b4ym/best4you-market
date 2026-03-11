'use client'

import { useEffect, useRef } from 'react'
import {
  Star,
  TrendingUp,
  ShieldCheck,
  DollarSign,
  Zap,
  BarChart3,
  Users,
  Leaf,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'

const benefits = [
  {
    icon: Star,
    color: 'amber',
    title: 'Comodidade total para moradores',
    desc: 'Chega de filas em supermercados distantes. Os moradores compram o que precisam sem sair do condomínio, a qualquer hora.',
  },
  {
    icon: TrendingUp,
    color: 'emerald',
    title: 'Valorização do imóvel',
    desc: 'Condomínios com serviços modernos têm maior atratividade no mercado imobiliário, elevando o valor dos apartamentos.',
  },
  {
    icon: ShieldCheck,
    color: 'blue',
    title: 'Menor circulação externa',
    desc: 'Com menos saídas ao mercado, a segurança do condomínio melhora significativamente. Menos idas e vindas de moradores a pé ou de carro.',
  },
  {
    icon: DollarSign,
    color: 'green',
    title: 'Repasse financeiro mensal',
    desc: 'O condomínio recebe mensalmente uma porcentagem do faturamento do mercado, gerando renda extra para o fundo de reserva.',
  },
  {
    icon: Zap,
    color: 'violet',
    title: 'Operação automatizada',
    desc: 'Zero necessidade de funcionários, zero interferência na rotina do condomínio. O mercado funciona sozinho, com suporte técnico remoto.',
  },
  {
    icon: BarChart3,
    color: 'blue',
    title: 'Relatórios mensais ao síndico',
    desc: 'Transparência total: o síndico recebe relatórios detalhados com vendas, repasse e indicadores de desempenho.',
  },
  {
    icon: Users,
    color: 'rose',
    title: 'Mais qualidade de vida',
    desc: 'Um serviço que agrada toda a família. Produtos frescos, bebidas geladas e itens do dia a dia sempre disponíveis.',
  },
  {
    icon: Leaf,
    color: 'teal',
    title: 'Consumo consciente',
    desc: 'Menos deslocamentos de carro para compras pequenas. Uma contribuição real para a redução de emissões de CO₂.',
  },
]

const colorMap: Record<string, { bg: string; icon: string; ring: string }> = {
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-600',   ring: 'ring-amber-100' },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', ring: 'ring-emerald-100' },
  blue:    { bg: 'bg-blue-50',    icon: 'text-blue-600',    ring: 'ring-blue-100' },
  green:   { bg: 'bg-green-50',   icon: 'text-green-600',   ring: 'ring-green-100' },
  violet:  { bg: 'bg-violet-50',  icon: 'text-violet-600',  ring: 'ring-violet-100' },
  rose:    { bg: 'bg-rose-50',    icon: 'text-rose-600',    ring: 'ring-rose-100' },
  teal:    { bg: 'bg-teal-50',    icon: 'text-teal-600',    ring: 'ring-teal-100' },
}

export default function Benefits() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const targets = section.querySelectorAll('.reveal, .reveal-scale')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="beneficios" ref={sectionRef} className="py-24 lg:py-36 bg-surface-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="reveal flex justify-center mb-5">
            <Badge variant="blue">Por que escolher</Badge>
          </div>
          <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5">
            Benefícios reais para{' '}
            <span className="text-brand-600">síndicos e moradores</span>
          </h2>
          <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed">
            Mais do que uma conveniência, o minimercado autônomo é um ativo para o condomínio: gera receita, valoriza o imóvel e eleva a qualidade de vida de todos.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => {
            const c = colorMap[b.color]
            return (
              <div
                key={b.title}
                className={`reveal-scale delay-${(i % 4) * 100} group p-7 rounded-3xl bg-white border border-surface-200 hover:border-transparent hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl ${c.bg} ring-4 ${c.ring} flex items-center justify-center mb-5`}
                >
                  <b.icon size={20} className={c.icon} />
                </div>
                <h3 className="font-bold text-surface-900 text-base mb-2 leading-snug">{b.title}</h3>
                <p className="text-surface-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
