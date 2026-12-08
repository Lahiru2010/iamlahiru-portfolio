import localFont from 'next/font/local'
import { JetBrains_Mono, Instrument_Serif, Bricolage_Grotesque, Caveat } from 'next/font/google'
import './glow.css'
import './guide.css'
import SmoothScroll from '@/components/SmoothScroll'

// Self-hosted variable fonts (latin subset), from Google Fonts — SIL Open Font License.
const inter = localFont({
  src: './fonts/Inter-Latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-inter',
})

const grotesk = localFont({
  src: './fonts/SpaceGrotesk-Latin.woff2',
  weight: '500 700',
  display: 'swap',
  variable: '--font-grotesk',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-mono',
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
})

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
  display: 'swap',
  variable: '--font-display',
})

const hand = Caveat({
  subsets: ['latin'],
  weight: '600',
  display: 'swap',
  variable: '--font-hand',
})

export const metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'
  ),
  title: 'Lahiru Chathuranga | UI/UX Engineer',
  description:
    'Lahiru Chathuranga — UI/UX engineer. Half developer, half designer: designs in Figma, builds in React, Next.js and Vue, and works side by side with AI to ship faster.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07060D',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable} ${serif.variable} ${display.variable} ${hand.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
