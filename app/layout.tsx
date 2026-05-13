import type { Metadata, Viewport } from 'next'
import { Inter, Poppins, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: 'AGROMETRICS GLOBAL TECHNOLOGY | Engineering Africa\'s Intelligent Future',
  description: 'AMGT is a vision-driven technology ecosystem focused on AI, software engineering, cybersecurity, digital infrastructure, automation, agro-technology innovation, and future systems development. Building intelligent systems for Africa and beyond.',
  keywords: ['AI', 'Artificial Intelligence', 'Software Engineering', 'Cybersecurity', 'AgroTech', 'Digital Infrastructure', 'Africa Technology', 'Innovation', 'AMGT', 'Smart Agriculture', 'Youth Empowerment'],
  authors: [{ name: 'AGROMETRICS GLOBAL TECHNOLOGY' }],
  creator: 'AMGT',
  publisher: 'AGROMETRICS GLOBAL TECHNOLOGY',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://amgt.tech',
    siteName: 'AGROMETRICS GLOBAL TECHNOLOGY',
    title: 'AGROMETRICS GLOBAL TECHNOLOGY | Engineering Africa\'s Intelligent Future',
    description: 'AI systems, software engineering, cybersecurity, agro innovation, and scalable digital ecosystems.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AGROMETRICS GLOBAL TECHNOLOGY',
    description: 'Engineering Africa\'s Intelligent Future',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${inter.variable} ${poppins.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
