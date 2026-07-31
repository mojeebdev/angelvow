import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Terms & Conditions — AngelVow",
  description:
    "Read the Terms and Conditions for using AngelVow, including on-chain transaction finality, refunds, prohibited use, and dispute resolution.",
  openGraph: {
    title: "Terms & Conditions — AngelVow",
    url: "https://angelvow.xyz/terms",
    siteName: "AngelVow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms & Conditions — AngelVow",
    creator: "@MojeebMotion",
  },
  robots: { index: true, follow: false },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "AngelVow Terms & Conditions",
  url: "https://angelvow.xyz/terms",
  datePublished: "2026-03-22",
  dateModified: "2026-03-22",
  publisher: {
    "@type": "Organization",
    name: "BlindspotLab",
    url: "https://blindspotlab.xyz",
  },
  about: {
    "@type": "Thing",
    name: "Terms and Conditions",
  },
}

const TERMS = `AngelVow is provided as a decentralized platform. By using it, you agree to these terms.

**Effective Date:** March 22, 2026
**Platform:** AngelVow (angelvow.xyz)
**Operated by:** BlindspotLab

### 1. Acceptance of Terms
By accessing or using AngelVow, you agree to be bound by these Terms and Conditions. If you do not agree, do not use the platform.

### 2. What AngelVow Is
AngelVow is a decentralized platform that allows users to create funding wishes and charity vaults powered by USDC on Base Mainnet. AngelVow provides the interface and smart contracts — it does not custody funds, guarantee outcomes, or act as a financial intermediary.

### 3. User Eligibility
- You must be at least 18 years old
- You must have legal capacity to enter into a binding agreement
- You must not be in a jurisdiction where this platform is prohibited
- You are responsible for complying with all applicable local laws

### 4. On-Chain Transactions Are Final
All donations and vault contributions are executed via smart contracts on Base Mainnet. Once confirmed on-chain, transactions cannot be reversed by AngelVow. You are solely responsible for verifying transaction details before confirming.

### 5. Refunds
Refunds are only available through the smart contract refund mechanism. A donor may claim a refund only if a wish's deadline has passed and its funding goal was not met. AngelVow does not process manual refunds outside of smart contract logic. Platform fees (if applicable) are non-refundable.

### 6. Platform Fees
No platform fee is currently charged. Any future fees will be clearly disclosed before a transaction is confirmed.

### 7. Prohibited Use
You agree not to:
- Create fraudulent, misleading, or deceptive wishes or vaults
- Solicit funds for illegal activities
- Impersonate another person or entity
- Violate any applicable law or regulation
- Attempt to exploit, hack, or disrupt the platform or its smart contracts
- Launder money or finance terrorism
- Create wishes that promote hate, violence, or discrimination

### 8. Disclaimer of Warranties
AngelVow is provided "as is" without warranties of any kind. We do not guarantee the platform will be error-free or that wishes will be funded.

### 9. Limitation of Liability
To the maximum extent permitted by law, BlindspotLab and AngelVow shall not be liable for loss of funds due to smart contract interaction, user error, or actions of third-party wallet providers.

### 10. Dispute Resolution
Disputes shall be resolved by good faith negotiation, then binding arbitration. Class action lawsuits are expressly waived. Governing law: Federal Arbitration Act and applicable Nigerian law.

### 11. Intellectual Property
All AngelVow branding, design, and non-smart-contract code is the property of BlindspotLab. Smart contracts are open and verifiable on Basescan.

### 12. Termination
AngelVow reserves the right to suspend or terminate your account at any time for violation of these terms.

### 13. Changes to Terms
We may update these terms at any time. Continued use constitutes acceptance.

### 14. Contact
Email: support@angelvow.xyz
X: @MojeebMotion
Website: angelvow.xyz`

function renderContent(text: string): ReactNode[] {
  const elements: ReactNode[] = []
  const lines = text.split("\n")
  let liBuffer: string[] = []
  let isFirstPara = true

  const flushList = (key: string) => {
    if (!liBuffer.length) return
    elements.push(
      <ul key={key} style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, margin: "12px 0" }}>
        {liBuffer.map((item, i) => (
          <li key={i} style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(26,20,16,0.6)" }}>{item}</li>
        ))}
      </ul>
    )
    liBuffer = []
  }

  lines.forEach((line, i) => {
    if (line.trim() === "") return
    if (line.startsWith("### ")) {
      flushList(`l${i}`)
      elements.push(
        <h3 key={i} style={{ fontFamily: "var(--font-playfair), serif", fontSize: 18, fontWeight: 400, color: "#1A1410", marginTop: 28, marginBottom: 10 }}>
          {line.replace("### ", "")}
        </h3>
      )
    } else if (line.startsWith("- ")) {
      liBuffer.push(line.replace("- ", "").replace(/\*\*(.*?)\*\*/g, "$1"))
    } else if (line.startsWith("**") && line.includes(":")) {
      flushList(`l${i}`)
      elements.push(<p key={i} style={{ fontSize: 12, color: "rgba(26,20,16,0.4)", letterSpacing: "0.02em" }}>{line.replace(/\*\*(.*?)\*\*/g, "$1")}</p>)
    } else {
      flushList(`l${i}`)
      if (isFirstPara) {
        elements.push(<p key={i} style={{ fontSize: 14, color: "rgba(26,20,16,0.5)", marginBottom: 8 }}>{line.replace(/\*\*(.*?)\*\*/g, "$1")}</p>)
        isFirstPara = false
      } else {
        elements.push(<p key={i} style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(26,20,16,0.6)", marginBottom: 6 }}>{line.replace(/\*\*(.*?)\*\*/g, "$1")}</p>)
      }
    }
  })
  flushList("end")
  return elements
}

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div>
        <div style={{
          background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
          padding: "56px 28px 48px",
        }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#E07B39", marginBottom: 14 }}>
              Legal
            </p>
            <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 400, color: "#1A1410" }}>
              Terms & Conditions
            </h1>
          </div>
        </div>

        <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 28px 80px" }}>
          <div style={{ padding: "32px", background: "#fff", border: "1px solid rgba(26,20,16,0.07)", borderRadius: 16 }}>
            {renderContent(TERMS)}
          </div>

          <p style={{ textAlign: "center", fontSize: 13, color: "rgba(26,20,16,0.4)", marginTop: 28 }}>
            Questions?{" "}
            <a href="mailto:support@angelvow.xyz" style={{ color: "#E07B39", textDecoration: "none" }}>
              support@angelvow.xyz
            </a>
          </p>
        </div>
      </div>
    </>
  )
}