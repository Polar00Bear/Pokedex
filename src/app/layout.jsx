import { Bangers } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const bangers = Bangers({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bangers-google',
})

export const metadata = {
  title: 'Pokédex - H.S',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={bangers.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <main className="mx-auto max-w-[1200px] px-4 py-8">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
