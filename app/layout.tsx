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
