import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Best4YOU Market — Minimercado Autônomo 24h no seu Condomínio',
  description:
    'Comodidade para os moradores e geração de receita para o condomínio. Instale um minimercado autônomo 24h no seu condomínio com tecnologia de ponta.',
  keywords: [
    'minimercado autônomo',
    'condomínio',
    'mercado 24h',
    'tecnologia',
    'síndico',
    'administradora',
    'best4you',
  ],
  openGraph: {
    title: 'Best4YOU Market — Minimercado Autônomo 24h',
    description: 'Comodidade para os moradores e geração de receita para o condomínio.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-surface-900">
        {children}
      </body>
    </html>
  )
}
