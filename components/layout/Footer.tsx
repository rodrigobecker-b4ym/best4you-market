import { MapPin, Phone, Mail, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface-950 text-surface-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
                <span className="text-white font-black text-sm">B4</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Best4YOU<span className="text-brand-400"> Market</span>
              </span>
            </div>
            <p className="text-surface-400 text-sm leading-relaxed max-w-xs">
              Transformando condomínios em ambientes mais convenientes e inteligentes com
              minimercados autônomos de última geração.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-surface-800 flex items-center justify-center text-surface-400 hover:text-white hover:bg-brand-600 transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-surface-800 flex items-center justify-center text-surface-400 hover:text-white hover:bg-brand-600 transition-all"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Navegação</h4>
            <ul className="space-y-2.5">
              {[
                ['O que é', '#o-que-e'],
                ['Benefícios', '#beneficios'],
                ['Como funciona', '#como-funciona'],
                ['Tecnologia', '#tecnologia'],
                ['Implantação', '#implantacao'],
                ['Repasse', '#repasse'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <Phone size={14} className="mt-0.5 text-brand-400 shrink-0" />
                <span>+55 51 98917-0426</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Mail size={14} className="mt-0.5 text-brand-400 shrink-0" />
                <span>best4you.contato@gmail.com</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin size={14} className="mt-0.5 text-brand-400 shrink-0" />
                <span>Porto Alegre, RS, Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-surface-500 text-sm">
            © {new Date().getFullYear()} Best4YOU Market. Todos os direitos reservados.
          </p>
          <p className="text-surface-600 text-xs">
            CNPJ: 61.269.873/0001-99
          </p>
        </div>
      </div>
    </footer>
  )
}
