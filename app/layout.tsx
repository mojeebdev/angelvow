import type { Metadata } from "next"
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google"
import { WalletProvider } from "@/components/providers/wallet-provider"
import { SessionProvider } from "next-auth/react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AngelVow — Wish. Give. Fulfill.",
  description: "Real people. Real needs. Funded on-chain.",
  metadataBase: new URL("https://angelvow.xyz"),
  openGraph: {
    title: "AngelVow",
    description: "Real people. Real needs. Funded on-chain.",
    url: "https://angelvow.xyz",
    siteName: "AngelVow",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AngelVow",
    description: "Real people. Real needs. Funded on-chain.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body>
        <SessionProvider>
          <WalletProvider>
            {children}
          </WalletProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
