import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: 'StudySearch | The Unified Search Engine for Developers',
    template: '%s | StudySearch',
  },
  
  description: 'Stop tab switching. Search YouTube, GitHub, Google Scholar, and Kaggle simultaneously in one interface. The fastest way to find tutorials, code, papers, and datasets.',
  
  keywords: [
    'StudySearch',
    'unified search engine',
    'developer tools',
    'search youtube and github',
    'search github and youtube together',
    'machine learning resources',
    'find kaggle datasets',
    'programming tutorials',
    'developer research tool',
    'best search engine for programmers',
    'code search engine',
    'academic paper search',
    'tutorial finder'
  ],

  authors: [{ name: 'Nithin MS' }],
  creator: 'Nithin MS',
  
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://studysearch.vercel.app',
    title: 'StudySearch - One Search Bar, 4 Knowledge Sources',
    description: 'Don\'t open 10 tabs. Find the Code (GitHub), the Video (YouTube), the Paper (Scholar), and the Data (Kaggle) in one click.',
    siteName: 'StudySearch',
    images: [
      {
        url: 'https://studysearch.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'StudySearch Interface Preview',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'StudySearch | Stop Tab Switching',
    description: 'The Google for Developers. Search YouTube + GitHub + Scholar + Kaggle instantly.',
    images: ['https://studysearch.vercel.app/og-image.jpg'],
    creator: '@nithin3003',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
