'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, CheckCircle2, Phone, Mail, MessageSquare } from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

interface FormData {
  name: string
  condo: string
  city: string
  phone: string
  email: string
  units: string
  message: string
}

const initialForm: FormData = {
  name: '',
  condo: '',
  city: '',
  phone: '',
  email: '',
  units: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const msg = [
      `*Nova solicitação de proposta*`,
      ``,
      `*Nome:* ${form.name}`,
      `*Condomínio:* ${form.condo}`,
      `*Cidade:* ${form.city}`,
      `*Unidades:* ${form.units || 'Não informado'}`,
      `*Telefone:* ${form.phone}`,
      `*E-mail:* ${form.email}`,
      form.message ? `*Mensagem:* ${form.message}` : '',
    ].filter(Boolean).join('\n')

    const url = `https://wa.me/5551989170426?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')

    setLoading(false)
    setSubmitted(true)
  }

  const inputCls =
    'w-full h-12 px-4 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all'

  return (
    <section id="contato" ref={sectionRef} className="py-24 lg:py-36 bg-surface-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — info */}
          <div>
            <div className="reveal mb-5">
              <Badge variant="blue">Entre em contato</Badge>
            </div>
            <h2 className="reveal delay-100 text-4xl lg:text-5xl font-black tracking-tight text-surface-900 mb-5">
              Pronto para transformar{' '}
              <span className="text-brand-600">seu condomínio</span>?
            </h2>
            <p className="reveal delay-200 text-lg text-surface-500 leading-relaxed mb-10">
              Preencha o formulário e nossa equipe entra em contato em até 24 horas com uma
              proposta personalizada para o seu condomínio.
            </p>

            {/* Contact options */}
            <div className="reveal delay-300 space-y-4">
              {[
                {
                  icon: Phone,
                  label: 'Ligue para nós',
                  value: '+55 51 98917-0426',
                  sub: 'Seg–Sex, 9h–18h',
                  href: 'tel:+5551989170426',
                },
                {
                  icon: MessageSquare,
                  label: 'WhatsApp',
                  value: '+55 51 98917-0426',
                  sub: 'Resposta em minutos',
                  href: 'https://wa.me/5551989170426',
                },
                {
                  icon: Mail,
                  label: 'E-mail',
                  value: 'best4you.contato@gmail.com',
                  sub: 'Resposta em até 24h',
                  href: 'mailto:best4you.contato@gmail.com',
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-surface-200 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/50 transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-50 group-hover:bg-brand-600 flex items-center justify-center transition-colors">
                    <c.icon size={18} className="text-brand-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm text-surface-500">{c.label}</p>
                    <p className="font-semibold text-surface-900 text-sm">{c.value}</p>
                    <p className="text-xs text-surface-400 mt-0.5">{c.sub}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal-right">
            <div className="bg-white rounded-3xl border border-surface-200 shadow-xl shadow-surface-100 p-8 lg:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                    <CheckCircle2 size={30} className="text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-black text-surface-900 mb-2">Recebemos sua solicitação!</h3>
                  <p className="text-surface-500 text-sm leading-relaxed max-w-sm">
                    Nossa equipe entrará em contato em até 24 horas com uma proposta
                    personalizada para o seu condomínio.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm(initialForm) }}
                    className="mt-8 text-brand-600 text-sm font-semibold hover:underline"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-surface-900 mb-6">Solicitar proposta gratuita</h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-surface-600 mb-1.5">Seu nome *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="João Silva"
                        value={form.name}
                        onChange={handleChange}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-surface-600 mb-1.5">Nome do condomínio *</label>
                      <input
                        type="text"
                        name="condo"
                        required
                        placeholder="Residencial das Flores"
                        value={form.condo}
                        onChange={handleChange}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-surface-600 mb-1.5">Cidade *</label>
                      <input
                        type="text"
                        name="city"
                        required
                        placeholder="São Paulo, SP"
                        value={form.city}
                        onChange={handleChange}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-surface-600 mb-1.5">Nº de unidades</label>
                      <select
                        name="units"
                        value={form.units}
                        onChange={handleChange}
                        className={inputCls}
                      >
                        <option value="">Selecione</option>
                        <option value="até 50">Até 50 unidades</option>
                        <option value="50-100">50 a 100 unidades</option>
                        <option value="100-200">100 a 200 unidades</option>
                        <option value="200+">Mais de 200 unidades</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-surface-600 mb-1.5">Telefone / WhatsApp *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="(11) 9 9999-9999"
                        value={form.phone}
                        onChange={handleChange}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-surface-600 mb-1.5">E-mail *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="joao@email.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-surface-600 mb-1.5">Mensagem (opcional)</label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Conte um pouco mais sobre o condomínio ou suas dúvidas..."
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputCls} h-auto py-3 resize-none`}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full justify-center group"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Solicitar proposta gratuita
                        <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-surface-400 mt-2">
                    Sem spam. Seus dados estão protegidos.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
