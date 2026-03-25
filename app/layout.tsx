import type { Metadata } from "next"
import { Cormorant_Garamond, DM_Mono } from "next/font/google"
import { WalletProvider } from "@/components/providers/wallet-provider"
import { SessionProvider } from "next-auth/react"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AngelVow — Wish. Give. Fulfill.",
  description: "A decentralized platform for making and fulfilling wishes on-chain.",
  openGraph: {
    title: "AngelVow",
    description: "Wish. Give. Fulfill.",
    url: "https://angelvow.xyz",
    siteName: "AngelVow",
    images: [{ url: "/og-image.png" }],
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmMono.variable}`}>
      <body className="bg-[#0D1117] text-[#F5F0E8] font-cormorant antialiased">
        <SessionProvider>
          <WalletProvider>
            {children}
          </WalletProvider>
        </SessionProvider>
      </body>
    </html>
  )
}