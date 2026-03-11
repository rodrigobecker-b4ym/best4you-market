'use client'

import { useEffect, useRef } from 'react'
import { Smartphone, CreditCard, Package, Shield, TrendingUp, Clock } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const pillars = [
  {
    icon: Clock,
    title: 'Operação 24 horas',
    desc: 'O mercado funciona ininterruptamente, todos os dias do ano, sem necessidade de funcionários presenciais.',
  },
  {
    icon: Smartphone,
    title: 'Acesso via aplicativo',
    desc: 'O morador desbloqueia o mercado diretamente pelo celular, com autenticação segura e rápida.',
  },
  {
    icon: CreditCard,
    title: 'Pagamento 100% digital',
    desc: 'PIX, cartão de crédito, débito e carteiras digitais. Sem filas, sem troco, sem atrito.',
  },
  {
    icon: Package,
    title: 'Mix de produtos curado',
    desc: 'Produtos selecionados para o perfil do condomínio: alimentos, bebidas, higiene e muito mais.',
  },
  {
    icon: Shield,
    title: 'Segurança total',
    desc: 'Câmeras, controle de acesso biométrico e sistema antifraude integrado monitoram cada transação.',
  },
  {
    icon: TrendingUp,
    title: 'Relatórios para o síndico',
    desc: 'Dashboard completo com faturamento, produtos mais vendidos e repasse financeiro detalhado.',
  },
]

export default function WhatIs() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const targets = section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="o-que-e" ref={sectionRef} className="py-24 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="reveal flex justify-center mb-5">
            <Badge variant="blue">O que é a Best4YOU Market</Badge>
          </div>
          <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5">
            Um minimercado completo{' '}
            <span className="text-brand-600">dentro do seu prédio</span>
          </h2>
          <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed">
            A Best4YOU Market instala e opera minimercados autônomos em condomínios residenciais.
            Nossa tecnologia permite que os moradores façam compras a qualquer hora do dia ou da
            noite, com total segurança e praticidade (tudo sem sair do condomínio).
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className={`reveal delay-${(i % 3) * 100 + 100} group relative bg-surface-50 hover:bg-white border border-surface-200 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-100/50 rounded-3xl p-8 transition-all duration-300 cursor-default`}
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-100 group-hover:bg-brand-600 flex items-center justify-center mb-5 transition-colors duration-300">
                <p.icon
                  size={22}
                  className="text-brand-600 group-hover:text-white transition-colors duration-300"
                />
              </div>
              <h3 className="font-bold text-surface-900 text-lg mb-2">{p.title}</h3>
              <p className="text-surface-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
