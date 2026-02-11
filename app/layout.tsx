import './globals.css'
import { Plus_Jakarta_Sans } from 'next/font/google'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata = {
  title: 'Scons9 Interiors',
  description: 'Minimal, classic and elegant construction & interior solutions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`
          ${jakarta.className}
          bg-[#fdf6e3]
          text-gray-900
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  )
}
