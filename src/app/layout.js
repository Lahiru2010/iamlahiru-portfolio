import localFont from 'next/font/local'
import 'bootstrap/dist/css/bootstrap.min.css'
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
  title: 'Lahiru Chathuranga | UI/UX Engineer',
  description:
    'Portfolio of Lahiru Chathuranga — front-end developer and product designer crafting seamless experiences through creativity and code.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>{children}</body>
    </html>
  )
}
