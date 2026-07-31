import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About — AngelVow",
  description:
    "AngelVow is a decentralized wishlist and community funding platform built on Base Mainnet. Learn how it works and who built it.",
  openGraph: {
    title: "About — AngelVow",
    description:
      "Connecting people with real needs to communities willing to help — using USDC on-chain so every donation is transparent, traceable, and trustless.",
    url: "https://angelvow.xyz/about",
    siteName: "AngelVow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About — AngelVow",
    description: "Decentralized wishlist & community funding on Base Mainnet.",
    creator: "@MojeebMotion",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "About AngelVow",
  url: "https://angelvow.xyz/about",
  description:
    "AngelVow is a decentralized wishlist and community funding platform built on Base Mainnet by BlindspotLab.",
  publisher: {
    "@type": "Organization",
    name: "BlindspotLab",
    url: "https://blindspotlab.xyz",
    contactPoint: {
      "@type": "ContactPoint",
      email: "mojeeb.eth@gmail.com",
    },
  },
}

export default function AboutPage() {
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
          padding: "64px 28px 56px",
        }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#E07B39", marginBottom: 16 }}>
              Our Story
            </p>
            <h1 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: "clamp(38px, 5vw, 56px)",
              fontWeight: 400, lineHeight: 1.08,
              color: "#1A1410",
            }}>
              Turning wishes into<br />
              <em>on-chain reality</em>
            </h1>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "56px 28px 80px" }}>

          {/* What is AngelVow */}
          <section style={{ marginBottom: 52 }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 28, fontWeight: 400, color: "#1A1410", marginBottom: 16,
            }}>
              What is AngelVow?
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(26,20,16,0.65)", marginBottom: 16 }}>
              AngelVow is a decentralized wishlist and community funding platform built on{" "}
              <strong style={{ color: "#1A1410" }}>Base Mainnet</strong>. It connects people who have real, urgent needs
              with communities willing to help — using USDC on-chain so every donation is transparent, traceable, and trustless.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(26,20,16,0.65)" }}>
              Whether it&apos;s medical bills, tuition fees, housing deposits, or equipment for a small business — AngelVow
              gives everyone a dignified way to ask for help and a reliable way to give it.
            </p>
          </section>

          {/* How it works */}
          <section style={{ marginBottom: 52 }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 28, fontWeight: 400, color: "#1A1410", marginBottom: 24,
            }}>
              How it works
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { n: "01", title: "Make a Wish", desc: "Create a wish with a title, description, funding goal, and deadline. Be honest — the community responds to real stories." },
                { n: "02", title: "Community Funds It", desc: "Anyone with a connected wallet can donate USDC directly to your wish. Funds are held in a smart contract until your goal is met." },
                { n: "03", title: "Funds Released On-Chain", desc: "Once your goal is reached, funds are automatically released to your wallet via smart contract — no middleman, no delays." },
                { n: "04", title: "Refunds If Unfunded", desc: "If your deadline passes without reaching the goal, donors can claim full refunds directly through the platform." },
              ].map((step) => (
                <div key={step.n} style={{
                  display: "flex", gap: 20,
                  padding: "20px 24px",
                  background: "#fff",
                  border: "1px solid rgba(26,20,16,0.07)",
                  borderRadius: 14,
                }}>
                  <span style={{
                    fontFamily: "var(--font-playfair), serif",
                    fontSize: 24, fontWeight: 400, color: "rgba(224,123,57,0.35)",
                    flexShrink: 0, lineHeight: 1,
                  }}>
                    {step.n}
                  </span>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 600, color: "#1A1410", marginBottom: 6 }}>{step.title}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(26,20,16,0.55)" }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Vaults */}
          <section style={{ marginBottom: 52 }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 28, fontWeight: 400, color: "#1A1410", marginBottom: 16,
            }}>
              Vaults — Community Pools
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(26,20,16,0.65)" }}>
              Vaults are shared on-chain pools where communities, DAOs, or groups can pool funds together and distribute
              them to wishes they collectively support. If you run a community, a Vault lets you turn your members&apos;
              contributions into direct, meaningful impact.
            </p>
          </section>

          {/* Built by */}
          <section style={{
            padding: "28px 28px",
            background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 100%)",
            borderRadius: 16,
          }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 22, fontWeight: 400, color: "#1A1410", marginBottom: 12,
            }}>
              Built by BlindspotLab
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(26,20,16,0.6)", marginBottom: 16 }}>
              AngelVow is a product of <strong style={{ color: "#1A1410" }}>BlindspotLab</strong> — a Web3 product studio
              focused on building tools that create real-world impact on-chain.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="mailto:mojeeb.eth@gmail.com" style={{
                fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                mojeeb.eth@gmail.com
              </a>
              <a href="https://x.com/MojeebMotion" target="_blank" rel="noopener noreferrer" style={{
                fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1l5 5.8L1 13h1.5l4.2-4.8L10.5 13H13L7.7 6.9 12.5 1H11L6.5 5.5 3.5 1H1Z" fill="currentColor"/>
                </svg>
                @MojeebMotion
              </a>
              <a href="https://blindspotlab.xyz" target="_blank" rel="noopener noreferrer" style={{
                fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M7 1.5C7 1.5 5 4 5 7s2 5.5 2 5.5M7 1.5C7 1.5 9 4 9 7s-2 5.5-2 5.5M1.5 7h11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                blindspotlab.xyz
              </a>
            </div>
          </section>

        </div>
      </div>
    </>
  )
}