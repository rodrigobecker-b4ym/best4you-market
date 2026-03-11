'use client'

import { useEffect, useRef } from 'react'

import Badge from '@/components/ui/Badge'


export default function Structure() {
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
    <section id="estrutura" ref={sectionRef} className="py-24 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <div className="reveal mb-5">
              <Badge variant="blue">Estrutura completa</Badge>
            </div>
            <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5">
              Equipamentos de{' '}
              <span className="text-brand-600">alta qualidade</span>,{' '}
              instalação por nossa conta
            </h2>
            <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed mb-8">
              Entregamos uma estrutura completa, moderna e funcional.
              Tudo instalado, configurado e pronto para operar. O condomínio não precisa
              investir nenhum centavo.
            </p>

            {/* Key metrics */}
            <div className="reveal delay-300 grid grid-cols-2 gap-5">
              {[
                { value: '12–25m²', label: 'Espaço necessário' },
                { value: 'R$ 0', label: 'Custo para o condomínio' },
                { value: '7 dias', label: 'Prazo de instalação' },
                { value: '500+', label: 'Produtos disponíveis' },
              ].map((m) => (
                <div key={m.label} className="bg-surface-50 border border-surface-200 rounded-2xl p-5">
                  <div className="text-3xl font-black text-brand-600 mb-1">{m.value}</div>
                  <div className="text-sm text-surface-500">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — photo mosaic */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { src: '/images/p10_img5.jpeg', label: 'Vista exterior' },
              { src: '/images/p17_img5.jpeg', label: 'Gôndolas e prateleiras' },
              { src: '/images/p16_img5.jpeg', label: 'Seção refrigerada' },
              { src: '/images/p15_img5.jpeg', label: 'Área de pagamento' },
            ].map((photo, i) => (
              <div
                key={photo.src}
                className={`reveal-scale delay-${i * 75} relative rounded-2xl overflow-hidden aspect-[4/3] group`}
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-white text-[11px] font-semibold drop-shadow">
                  {photo.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
