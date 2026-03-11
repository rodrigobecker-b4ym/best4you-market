'use client'

import { ArrowRight, PlayCircle, Clock, Smartphone, ShoppingCart, Star, Zap } from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

const stats = [
  { value: '24h', label: 'Funcionamento ininterrupto' },
  { value: '100%', label: 'Pagamento digital' },
  { value: '0 custo', label: 'Para o condomínio' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-surface-950 via-brand-950 to-brand-900">
      {/* Ambient glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-400/10 blur-[100px]" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — Copy */}
          <div>
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
              <span className="text-sm text-white/80 font-medium">Novo modelo para condomínios modernos</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-white mb-6 animate-fade-up">
              Minimercado{' '}
              <span className="relative">
                <span className="gradient-text">autônomo 24h</span>
              </span>{' '}
              dentro do seu{' '}
              <span className="text-brand-300">condomínio</span>
            </h1>

            {/* Sub */}
            <p className="text-lg lg:text-xl text-white/60 leading-relaxed max-w-lg mb-10 animate-fade-up [animation-delay:0.15s]">
              Comodidade para os moradores e{' '}
              <span className="text-white/90 font-medium">geração de receita</span> para o
              condomínio. Tecnologia de ponta, operação 24h, sem custo de implantação.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-14 animate-fade-up [animation-delay:0.25s]">
              <a href="#contato">
                <Button size="xl" variant="primary" className="group">
                  Solicitar proposta
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#como-funciona">
                <Button size="xl" variant="outline" className="group">
                  <PlayCircle size={18} />
                  Como funciona
                </Button>
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 animate-fade-up [animation-delay:0.35s]">
              {stats.map((s) => (
                <div key={s.value}>
                  <div className="text-2xl font-black text-white">{s.value}</div>
                  <div className="text-sm text-white/50 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — App mockup */}
          <div className="hidden lg:flex justify-center items-center animate-fade-in [animation-delay:0.4s]">
            <div className="relative w-full max-w-[340px]">
              {/* Phone shell */}
              <div className="relative glass rounded-[2.5rem] p-[3px] shadow-2xl shadow-black/60 animate-float">
                <div className="rounded-[2.4rem] overflow-hidden bg-[#0a0a0f] aspect-[9/19]">

                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 pt-4 pb-2">
                    <span className="text-white/40 text-[10px] font-medium">9:41</span>
                    <div className="flex gap-1 items-center">
                      <div className="w-3 h-1.5 rounded-sm bg-white/30" />
                      <div className="w-3 h-1.5 rounded-sm bg-white/30" />
                      <div className="w-4 h-1.5 rounded-sm bg-white/30" />
                    </div>
                  </div>

                  {/* App header */}
                  <div className="px-5 pb-3">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-white/50 text-[11px]">Boa tarde, Rodrigo 👋</p>
                        <p className="text-white text-base font-bold leading-tight">Best4YOU Market</p>
                      </div>
                      <div className="w-9 h-9 rounded-2xl bg-brand-600 flex items-center justify-center">
                        <ShoppingCart size={16} className="text-white" />
                      </div>
                    </div>

                    {/* Search bar */}
                    <div className="bg-white/8 border border-white/10 rounded-2xl px-4 py-2.5 flex items-center gap-2 mb-4">
                      <div className="w-3.5 h-3.5 rounded-full border border-white/30" />
                      <span className="text-white/30 text-xs">Buscar produto...</span>
                    </div>

                    {/* Category pills */}
                    <div className="flex gap-2 mb-4 overflow-hidden">
                      {['Todos', 'Bebidas', 'Snacks', 'Higiene'].map((cat, i) => (
                        <span
                          key={cat}
                          className={`shrink-0 text-[10px] font-semibold px-3 py-1 rounded-full ${
                            i === 0
                              ? 'bg-brand-600 text-white'
                              : 'bg-white/8 text-white/50 border border-white/10'
                          }`}
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    {/* Promo banner */}
                    <div className="bg-gradient-to-r from-brand-700 to-brand-500 rounded-2xl p-4 mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-white/70 text-[10px] font-medium uppercase tracking-wide">Oferta do dia</p>
                        <p className="text-white text-sm font-bold">Refrigerante Lata</p>
                        <p className="text-brand-200 text-lg font-black">R$ 4,90</p>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-2xl">
                        🥤
                      </div>
                    </div>

                    {/* Product grid */}
                    <p className="text-white/40 text-[10px] font-semibold uppercase tracking-wider mb-3">Mais vendidos</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { emoji: '💧', name: 'Água 500ml', price: 'R$ 2,90', hot: false },
                        { emoji: '🍫', name: 'Chocolate', price: 'R$ 5,50', hot: true },
                        { emoji: '🍺', name: 'Cerveja', price: 'R$ 6,90', hot: false },
                        { emoji: '🍿', name: 'Pipoca', price: 'R$ 4,50', hot: false },
                        { emoji: '🥛', name: 'Iogurte', price: 'R$ 5,90', hot: false },
                        { emoji: '⚡', name: 'Energético', price: 'R$ 9,90', hot: true },
                      ].map((item) => (
                        <div
                          key={item.name}
                          className="relative bg-white/6 border border-white/8 rounded-2xl p-2.5 flex flex-col items-center gap-1.5"
                        >
                          {item.hot && (
                            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                              <Zap size={8} className="text-white" />
                            </span>
                          )}
                          <span className="text-xl">{item.emoji}</span>
                          <p className="text-white/70 text-[9px] font-medium text-center leading-tight">{item.name}</p>
                          <p className="text-brand-400 text-[10px] font-black">{item.price}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="mt-3 mx-4 bg-white/6 border border-white/10 rounded-2xl px-4 py-3 flex items-center justify-around">
                    {[
                      { icon: ShoppingCart, label: 'Loja', active: true },
                      { icon: Star, label: 'Favoritos', active: false },
                      { icon: Zap, label: 'Ofertas', active: false },
                      { icon: Smartphone, label: 'Conta', active: false },
                    ].map(({ icon: Icon, label, active }) => (
                      <div key={label} className="flex flex-col items-center gap-1">
                        <Icon size={14} className={active ? 'text-brand-400' : 'text-white/30'} />
                        <span className={`text-[8px] font-medium ${active ? 'text-brand-400' : 'text-white/30'}`}>{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Home indicator */}
                  <div className="flex justify-center mt-4 pb-3">
                    <div className="w-24 h-1 rounded-full bg-white/20" />
                  </div>

                </div>
              </div>

              {/* Floating chips */}
              <div className="absolute -top-4 -right-8 glass rounded-2xl px-4 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <Clock size={14} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">Aberto agora</p>
                    <p className="text-white/50 text-[10px]">24 horas, 7 dias</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-8 glass rounded-2xl px-4 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-brand-500/20 flex items-center justify-center">
                    <Smartphone size={14} className="text-brand-400" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">Acesso via app</p>
                    <p className="text-white/50 text-[10px]">iOS &amp; Android</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        <span className="text-white/40 text-xs font-medium tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  )
}
