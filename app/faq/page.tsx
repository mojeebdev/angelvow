import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about AngelVow — how wishes work, how donations are handled on-chain, wallet setup, USDC on Base, and more.",
  alternates: { canonical: "https://angelvow.xyz/faq" },
  openGraph: {
    title: "FAQ | AngelVow",
    description: "Everything you need to know about making and fulfilling wishes on AngelVow.",
    url: "https://angelvow.xyz/faq",
  },
}

const FAQS = [
  {
    q: "What is AngelVow?",
    a: "AngelVow is an on-chain crowdfunding platform where real people make wishes — fundraising goals — and angels fulfill them with USDC on Base Mainnet. Every transaction is transparent and settled directly on the blockchain.",
  },
  {
    q: "How do I make a wish?",
    a: "Sign in with Google or GitHub, click 'Make a Wish', fill in your title, description, goal amount in USDC, and an optional deadline. Once submitted, your wish appears on the feed and anyone can donate.",
  },
  {
    q: "What is USDC?",
    a: "USDC is a stablecoin pegged 1:1 to the US dollar. On AngelVow, all wishes are denominated and funded in USDC on Base Mainnet, meaning there's no price volatility — $10 donated is always $10 received.",
  },
  {
    q: "What is Base?",
    a: "Base is an Ethereum Layer 2 blockchain built by Coinbase. It offers fast, cheap transactions — gas fees are typically fractions of a cent — making it ideal for micro-donations and crowdfunding.",
  },
  {
    q: "Do I need a crypto wallet?",
    a: "You need a wallet to donate USDC. AngelVow supports MetaMask, Coinbase Wallet, and any injected browser wallet. You can sign in and browse without a wallet, but connecting one is required to donate.",
  },
  {
    q: "What happens when a wish is fully funded?",
    a: "When a wish reaches its goal amount, the smart contract allows the wish creator to release the funds to their wallet. The transaction is settled entirely on-chain with no intermediary.",
  },
  {
    q: "What if a wish expires without reaching its goal?",
    a: "If a wish has a deadline and it expires without being fully funded, donors can claim a full refund through the smart contract. No funds are lost.",
  },
  {
    q: "Does AngelVow take a platform fee?",
    a: "AngelVow does not take a percentage cut from donations. You pay only the Base network gas fee, which is typically less than a cent per transaction.",
  },
  {
    q: "What are Vaults?",
    a: "Vaults are community pools where multiple members contribute USDC together to collectively fund wishes. Any member can join a vault and pool resources with others.",
  },
  {
    q: "Is AngelVow open source?",
    a: "The smart contracts are deployed on Base Mainnet and verifiable on Basescan. The platform is built by BlindspotLab.",
  },
  {
    q: "Which countries can use AngelVow?",
    a: "AngelVow is accessible globally. Since it operates on blockchain infrastructure, anyone with a crypto wallet and USDC can participate regardless of location.",
  },
  {
    q: "How do I get USDC on Base?",
    a: "You can bridge USDC to Base using the official Base Bridge, or buy it directly on Coinbase and withdraw to Base. Coinbase Wallet users can get USDC on Base natively.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
}

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div>
        {/* Hero */}
        <div style={{
          background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
          padding: "56px 28px 48px",
        }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p style={{
              fontSize: 11, fontWeight: 600, letterSpacing: "0.18em",
              textTransform: "uppercase", color: "#E07B39", marginBottom: 14,
            }}>
              Help Center
            </p>
            <h1 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontWeight: 400, color: "#1A1410", marginBottom: 12,
            }}>
              Frequently Asked Questions
            </h1>
            <p style={{ fontSize: 15, color: "rgba(26,20,16,0.5)", lineHeight: 1.6 }}>
              Everything you need to know about making wishes, donating USDC, and how AngelVow works on-chain.
            </p>
          </div>
        </div>

        {/* FAQ list */}
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 28px 100px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {FAQS.map(({ q, a }, i) => (
              <FAQItem key={i} q={q} a={a} />
            ))}
          </div>

          {/* CTA */}
          <div style={{
            marginTop: 64, padding: "32px 28px", borderRadius: 16,
            background: "rgba(224,123,57,0.06)",
            border: "1px solid rgba(224,123,57,0.15)",
            textAlign: "center",
          }}>
            <p style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 22, fontWeight: 400, color: "#1A1410", marginBottom: 8,
            }}>
              Still have questions?
            </p>
            <p style={{ fontSize: 13, color: "rgba(26,20,16,0.5)", marginBottom: 20 }}>
              Reach out on X or browse the feed to see AngelVow in action.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="https://x.com/blindspotlab"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "10px 22px", borderRadius: 100, fontSize: 13, fontWeight: 600,
                  background: "#1A1410", color: "#fff", textDecoration: "none",
                }}>
                Ask on X
              </a>
              <Link href="/feed" style={{
                padding: "10px 22px", borderRadius: 100, fontSize: 13, fontWeight: 600,
                background: "transparent", color: "#E07B39", textDecoration: "none",
                border: "1px solid rgba(224,123,57,0.3)",
              }}>
                Browse Wishes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details style={{
      borderBottom: "1px solid rgba(26,20,16,0.07)",
      padding: "20px 0",
    }}>
      <summary style={{
        fontFamily: "var(--font-playfair), serif",
        fontSize: 17, fontWeight: 400, color: "#1A1410",
        cursor: "pointer", listStyle: "none",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        {q}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, opacity: 0.4 }}>
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </summary>
      <p style={{
        fontSize: 14, lineHeight: 1.75, color: "rgba(26,20,16,0.6)",
        marginTop: 12, paddingRight: 32,
      }}>
        {a}
      </p>
    </details>
  )
}