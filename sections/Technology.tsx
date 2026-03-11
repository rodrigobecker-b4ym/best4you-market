'use client'

import { useEffect, useRef } from 'react'
import { Smartphone, Camera, ShieldAlert, Package, HeadphonesIcon, Fingerprint, Wifi, Lock } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const features = [
  {
    icon: Fingerprint,
    title: 'Controle de acesso',
    desc: 'Desbloqueio via aplicativo com autenticação multifator. Apenas moradores cadastrados têm acesso.',
  },
  {
    icon: Camera,
    title: 'Câmeras inteligentes',
    desc: 'Monitoramento contínuo com IA que detecta comportamentos suspeitos e envia alertas em tempo real.',
  },
  {
    icon: ShieldAlert,
    title: 'Sistema antifraude',
    desc: 'Verificação em cada transação.',
  },
  {
    icon: Package,
    title: 'Gestão de estoque',
    desc: 'Reposição automática solicitada quando o estoque atinge nível mínimo.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte via WhatsApp',
    desc: 'Atendimento direto com nossa equipe técnica. Problemas resolvidos remotamente em minutos.',
  },
  {
    icon: Wifi,
    title: 'Conectividade total',
    desc: 'Sistema conectado à nuvem com redundância. Funciona mesmo em queda parcial de internet.',
  },
]

export default function Technology() {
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
    <section id="tecnologia" ref={sectionRef} className="py-24 lg:py-36 bg-surface-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full bg-brand-600/10 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-400/8 blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="reveal flex justify-center mb-5">
            <Badge variant="dark">Tecnologia & Segurança</Badge>
          </div>
          <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-white mb-5">
            Infraestrutura de{' '}
            <span className="gradient-text">nível enterprise</span>
          </h2>
          <p className="reveal delay-200 text-lg text-white/50 leading-relaxed">
            Cada detalhe foi projetado para garantir segurança, confiabilidade e uma
            experiência impecável para os moradores.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`reveal-scale delay-${(i % 3) * 100} group glass rounded-3xl p-7 hover:bg-white/12 transition-all duration-300`}
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-600/20 group-hover:bg-brand-600 flex items-center justify-center mb-5 transition-colors duration-300">
                <f.icon size={22} className="text-brand-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Security highlight banner */}
        <div className="reveal mt-14">
          <div className="glass rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center shrink-0">
              <Lock size={28} className="text-emerald-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-2">Zero responsabilidade para o condomínio</h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-2xl">
                Toda a responsabilidade operacional, técnica e de segurança é da Best4YOU Market.
                O condomínio apenas disponibiliza o espaço físico e recebe o repasse mensal.
                Sem riscos, sem burocracia.
              </p>
            </div>
            <div className="lg:shrink-0">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 rounded-full px-5 py-2.5 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Garantido em contrato
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
