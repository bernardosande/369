import type { Metadata } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  weight: ['700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Área do Aluno | 369',
  description: 'Acesse seu treino, dieta e acompanhe sua evolução com a consultoria 369.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=tanker@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-brand-dark text-white antialiased font-body selection:bg-brand-orange/30">
        {children}
      </body>
    </html>
  )
}
