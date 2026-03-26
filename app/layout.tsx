import type { Metadata } from "next"
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google"
import { WalletProvider } from "@/components/providers/wallet-provider"
import { SessionProvider } from "next-auth/react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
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
  title: {
    default: "AngelVow — Wish. Give. Fulfill.",
    template: "%s | AngelVow",
  },
  description:
    "AngelVow is an on-chain crowdfunding platform where real people make wishes and angels fulfill them with USDC on Base. No middlemen. No friction. Just giving.",
  metadataBase: new URL("https://angelvow.xyz"),
  keywords: [
    "on-chain crowdfunding",
    "crypto donations",
    "USDC giving",
    "Base blockchain",
    "Web3 fundraising",
    "decentralized charity",
    "wish fulfillment",
    "AngelVow",
    "DeFi giving",
    "blockchain donations",
  ],
  authors: [{ name: "AngelVow", url: "https://angelvow.xyz" }],
  creator: "AngelVow",
  publisher: "AngelVow",
  category: "Finance",
  applicationName: "AngelVow",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "AngelVow — Wish. Give. Fulfill.",
    description:
      "Make a wish. Fulfill one. AngelVow is the on-chain platform connecting people in need with angels who give — powered by USDC on Base.",
    url: "https://angelvow.xyz",
    siteName: "AngelVow",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AngelVow — Wish. Give. Fulfill.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AngelVow — Wish. Give. Fulfill.",
    description:
      "Make a wish. Fulfill one. On-chain crowdfunding powered by USDC on Base.",
    site: "@angelvow",
    creator: "@angelvow",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "https://angelvow.xyz",
  },
  icons: {
    icon: "/icon",
    shortcut: "/icon",
    apple: "/icon",
  },
  manifest: "/site.webmanifest",
  verification: {
    // google: "your-google-verification-code", // add when ready
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="d62515a6-f4b5-42ba-8176-15408f243396"
        />
      </head>
      <body>
        <SessionProvider>
          <WalletProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </WalletProvider>
        </SessionProvider>
      </body>
    </html>
  )
}