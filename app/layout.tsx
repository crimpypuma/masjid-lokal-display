import "./globals.css"
import { Inter, Noto_Sans_Arabic } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })
// Bundled so that Arabic displays even if the screen's device has no Arabic font
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
})

export const metadata = {
  title: {
    template: "%s | Bergsjöns moské",
    default: "Bergsjöns moské",
  },
  description: "Bönetider för Bergsjöns moské",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv">
      <head>
        <meta httpEquiv="refresh" content="300" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="theme-color" content="#0C5A4B" />
      </head>
      <body
        className={`${inter.className} ${arabic.variable} bg-mosqueGreen min-w-full min-h-screen`}
      >
        {children}
      </body>
    </html>
  )
}
