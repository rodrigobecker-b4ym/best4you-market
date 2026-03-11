'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const targets = section.querySelectorAll('.reveal, .reveal-scale')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal-scale relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 rounded-[40px] px-8 py-20 lg:px-20 text-center">
          {/* Decorative orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white/5 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-brand-400/10 blur-[80px] pointer-events-none" />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
              <span className="text-sm text-white/80 font-medium">Instalação gratuita para o condomínio</span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-white mb-6 max-w-3xl mx-auto leading-tight">
              Leve um minimercado autônomo para o seu condomínio
            </h2>

            <p className="text-lg lg:text-xl text-white/60 max-w-xl mx-auto mb-12 leading-relaxed">
              Entre em contato agora e receba uma proposta personalizada sem compromisso.
              Nossa equipe responde em menos de 24 horas.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a href="#contato">
                <Button size="xl" variant="secondary" className="group shadow-2xl">
                  Solicitar proposta grátis
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a
                href="https://wa.me/5551989170426?text=Ol%C3%A1%2C%20tenho%20interesse%20em%20instalar%20um%20minimercado%20no%20meu%20condom%C3%ADnio"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="xl" variant="outline">
                  Falar pelo WhatsApp
                </Button>
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap justify-center gap-8 mt-14">
              {[
                'Sem custo de implantação',
                'Contrato flexível',
                'Suporte dedicado',
                'Repasse mensal garantido',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-white/50 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
