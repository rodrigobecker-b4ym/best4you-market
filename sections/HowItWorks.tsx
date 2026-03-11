'use client'

import { useEffect, useRef } from 'react'
import { Smartphone, ShoppingBag, CreditCard, CheckCircle2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const steps = [
  {
    number: '01',
    icon: Smartphone,
    title: 'Abre o mercado pelo app',
    desc: 'O morador acessa o aplicativo Best4YOU, seleciona o mercado do seu condomínio e desbloqueia a porta com um toque.',
    detail: 'Autenticação segura via biometria ou PIN',
  },
  {
    number: '02',
    icon: ShoppingBag,
    title: 'Escolhe os produtos',
    desc: 'Navega pelas prateleiras físicas e escaneia os produtos com o celular ou seleciona pelo totem interativo.',
    detail: 'Mais de 500 itens disponíveis',
  },
  {
    number: '03',
    icon: CreditCard,
    title: 'Paga no totem digital',
    desc: 'Finaliza a compra no totem com PIX, cartão de crédito, débito ou carteira digital. Rápido, seguro, sem fila.',
    detail: 'PIX, cartão, carteiras digitais',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Compra finalizada',
    desc: 'Recebe o comprovante no app, a porta fecha automaticamente e o sistema registra tudo em tempo real.',
    detail: 'Comprovante digital instantâneo',
  },
]

export default function HowItWorks() {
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
    <section id="como-funciona" ref={sectionRef} className="py-24 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="reveal flex justify-center mb-5">
            <Badge variant="blue">Passo a passo</Badge>
          </div>
          <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5">
            Simples assim:{' '}
            <span className="text-brand-600">4 passos</span>
          </h2>
          <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed">
            Do app à compra finalizada em menos de 2 minutos. A experiência mais conveniente
            que um morador pode ter dentro do próprio condomínio.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line desktop */}
          <div className="hidden lg:block absolute top-[72px] left-[calc(12.5%+32px)] right-[calc(12.5%+32px)] h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className={`reveal delay-${i * 150} flex flex-col items-center text-center group`}>
                {/* Number circle */}
                <div className="relative mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-brand-600 group-hover:bg-brand-700 flex items-center justify-center shadow-lg shadow-brand-600/30 transition-colors z-10 relative">
                    <step.icon size={26} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-surface-900 border-2 border-white flex items-center justify-center">
                    <span className="text-white font-black text-[10px]">{step.number}</span>
                  </div>
                </div>

                <h3 className="font-bold text-surface-900 text-lg mb-3 leading-snug">{step.title}</h3>
                <p className="text-surface-500 text-sm leading-relaxed mb-4">{step.desc}</p>

                {/* Detail pill */}
                <span className="inline-flex items-center gap-1.5 bg-brand-50 text-brand-700 rounded-full px-3 py-1 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                  {step.detail}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="reveal mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-surface-50 border border-surface-200 rounded-2xl px-6 py-4">
            <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
            <p className="text-surface-600 text-sm">
              Toda a experiência é monitorada em tempo real. O síndico acompanha pelo painel administrativo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
