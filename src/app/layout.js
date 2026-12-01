import localFont from 'next/font/local'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/600.css'
import './globals.scss'

const barlow = localFont({
  src: [
    { path: './fonts/Barlow-Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/Barlow-Medium.ttf', weight: '500', style: 'normal' },
    { path: './fonts/Barlow-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: './fonts/Barlow-Bold.ttf', weight: '700', style: 'normal' },
    { path: './fonts/Barlow-ExtraBold.ttf', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-barlow',
})

export const metadata = {
  // Change this if you use a different domain
  metadataBase: new URL('https://iamlahiru.online'),
  title: 'Lahiru Chathuranga — UI/UX Engineer',
  description:
    'Portfolio of Lahiru Chathuranga — UI/UX engineer who designs the experience and then builds it. Banking, travel and trading products since 2013.',
  openGraph: {
    title: 'Lahiru Chathuranga — UI/UX Engineer',
    description: 'I design it, then I build it.',
    images: ['/images/my-self.png'],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#18181C',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>{children}</body>
    </html>
  )
}
