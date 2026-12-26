import type { Metadata } from 'next'
import { Oswald, Spline_Sans, Spline_Sans_Mono } from 'next/font/google'
import './globals.css'

const splineSans = Spline_Sans({
  subsets: ['latin'],
  variable: '--font-spline',
  weight: ['400', '600'],
  display: 'swap',
})

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-spline-mono',
  weight: ['500'],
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
    <html lang="pt-BR" className={`${splineSans.variable} ${splineMono.variable} ${oswald.variable}`}>
      <body className="bg-brand-dark text-white antialiased font-body selection:bg-brand-orange/30">
        {/* Com precedence, o React leva o link para o head sem conferir o resto: o Netlify insere texto ali */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=tanker@400&display=swap"
          rel="stylesheet"
          precedence="default"
        />
        {children}
      </body>
    </html>
  )
}
