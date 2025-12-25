import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ASC - Académie Sacré Cœur | Excellence du Bac Français à Tunis',
  description: 'Centre d\'excellence situé au Lac 3 (Tunis) dédié à la préparation du Bac Français. Préparation écrite, coaching oral et stages intensifs.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  )
}

