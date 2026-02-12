import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RebaMovie - Watch Agasobanuye Films & Luganda Translated Movies',
  description: 'Watch Agasobanuye films and Luganda-translated movies for free on RebaMovie. Stream or download anytime.',
  keywords: 'Agasobanuye Films, Luganda translated movies, Agasobanuye By Rocky, Vj Junior, Vj Ice P',
  openGraph: {
    title: 'Watch Agasobanuye Films & Luganda Translated Movies - RebaMovie',
    description: 'Watch Agasobanuye films and Luganda-translated movies for free on RebaMovie. Stream or download anytime.',
    url: 'https://www.rebamovie.com',
    siteName: 'RebaMovie',
    images: [
      {
        url: '/RebaMoviePoster.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
