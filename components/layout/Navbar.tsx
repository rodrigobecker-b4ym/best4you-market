'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import clsx from 'clsx'

const links = [
  { label: 'O que é', href: '#o-que-e' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Tecnologia', href: '#tecnologia' },
  { label: 'Repasse', href: '#repasse' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={clsx(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-surface-200/60 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-md group-hover:bg-brand-700 transition-colors">
              <span className="text-white font-black text-sm">B4</span>
            </div>
            <span
              className={clsx(
                'font-bold text-lg tracking-tight transition-colors',
                scrolled ? 'text-surface-900' : 'text-white'
              )}
            >
              Best4YOU<span className="text-brand-400"> Market</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={clsx(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-white/10',
                  scrolled
                    ? 'text-surface-600 hover:text-surface-900 hover:bg-surface-100'
                    : 'text-white/80 hover:text-white'
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Button href="#contato" size="md" variant={scrolled ? 'primary' : 'outline'}>
              Solicitar proposta
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className={clsx(
              'lg:hidden p-2 rounded-xl transition-colors',
              scrolled ? 'text-surface-700 hover:bg-surface-100' : 'text-white hover:bg-white/10'
            )}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={clsx(
          'lg:hidden overflow-hidden transition-all duration-300 bg-white border-b border-surface-200',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav className="px-6 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium text-surface-700 hover:text-brand-600 hover:bg-brand-50 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-3 border-t border-surface-100 mt-2">
            <Button href="#contato" size="lg" className="w-full justify-center">
              Solicitar proposta
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
