import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: "Pépites d'Or — Les meilleurs produits Amazon.ca",
    template: "%s | Pépites d'Or",
  },
  description: "Découvrez les meilleurs produits Amazon.ca sélectionnés pour le marché canadien-français. Tops comparatifs avec prix à jour.",
  keywords: ['amazon canada', 'meilleurs produits', 'top produits', 'comparatif', 'avis', 'prix'],
  metadataBase: new URL('https://pepitesdor.ca'),
  openGraph: {
    type: 'website',
    locale: 'fr_CA',
    siteName: "Pépites d'Or",
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA" className={inter.className}>
      <body className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#1A1A1A] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
