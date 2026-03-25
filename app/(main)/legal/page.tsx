"use client"

import { useState } from "react"
import Link from "next/link"

const PRIVACY = `## PRIVACY POLICY

**Effective Date:** March 22, 2026
**Platform:** AngelVow (angelvow.xyz)
**Operated by:** BlindspotLab (blindspotlab.xyz)

### 1. Introduction
AngelVow is a decentralized wishlist and charity platform built on Base Mainnet. We are committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.

### 2. Information We Collect

**Information you provide:**
- Name, email address, and profile photo (via Google OAuth)
- Wallet address (via Coinbase Smart Wallet connection)
- Wish titles, descriptions, and funding goals you create
- Messages attached to donations

**Information collected automatically:**
- Session data (stored in our database via NextAuth)
- On-chain transaction data (public by nature on Base Mainnet)
- Basic usage analytics

**Information we do NOT collect:**
- Private keys or seed phrases (we never have access to these)
- Payment card information (all transactions are on-chain USDC)

### 3. How We Use Your Information
- To create and manage your AngelVow account
- To display your wishes, vaults, and donation history
- To send you notifications about your wishes (if enabled)
- To improve platform performance and user experience
- To comply with applicable laws

### 4. On-Chain Data
All donations, wish funding, and vault transactions occur on Base Mainnet and are publicly visible on the blockchain. This data is permanent and cannot be deleted. AngelVow has no control over on-chain data.

### 5. Data Sharing
We do not sell your personal data. We may share data with:
- **Supabase** — database hosting
- **Vercel** — platform hosting
- **Google** — OAuth authentication provider
- **Coinbase** — Smart Wallet provider
- Law enforcement when legally required

### 6. Data Retention
We retain your account data for as long as your account is active. You may request deletion of your off-chain data at any time by contacting us. On-chain data cannot be deleted.

### 7. Cookies & Sessions
We use session cookies to keep you logged in. We do not use advertising or tracking cookies.

### 8. Your Rights
You have the right to:
- Access the personal data we hold about you
- Request correction of inaccurate data
- Request deletion of your off-chain data
- Withdraw consent at any time

To exercise these rights, contact: mojeeb.eth@gmail.com

### 9. Children
AngelVow is not intended for users under the age of 18. We do not knowingly collect data from minors.

### 10. Changes to This Policy
We may update this policy from time to time. We will notify users of significant changes via the platform.

### 11. Contact
BlindspotLab / AngelVow
Email: mojeeb.eth@gmail.com
X: @mojeebeth`

const TERMS = `## TERMS AND CONDITIONS

**Effective Date:** March 22, 2026
**Platform:** AngelVow (angelvow.xyz)
**Operated by:** BlindspotLab

### 1. Acceptance of Terms
By accessing or using AngelVow, you agree to be bound by these Terms and Conditions. If you do not agree, do not use the platform.

### 2. What AngelVow Is
AngelVow is a decentralized platform that allows users to create funding wishes and charity vaults powered by USDC on Base Mainnet. AngelVow provides the interface and smart contracts — it does not custody funds, guarantee outcomes, or act as a financial intermediary.

### 3. User Eligibility
- You must be at least 18 years old to use AngelVow
- You must have the legal capacity to enter into a binding agreement
- You must not be located in a jurisdiction where use of this platform is prohibited
- You are responsible for complying with all local laws applicable to your use of the platform

### 4. On-Chain Transactions Are Final
All donations and vault contributions are executed via smart contracts on Base Mainnet. Once a transaction is confirmed on-chain:
- It cannot be reversed by AngelVow
- It cannot be cancelled after execution
- AngelVow has no ability to recover lost or misdirected funds
- You are solely responsible for verifying transaction details before confirming

### 5. Refunds
Refunds are only available through the smart contract refund mechanism:
- A donor may claim a refund only if a wish's deadline has passed and its funding goal was not met
- Refunds must be claimed by the donor directly via the platform interface
- AngelVow does not process manual refunds outside of smart contract logic
- Platform fees (if applicable) are non-refundable

### 6. Platform Fees
AngelVow may charge a platform fee on donations in the future. Any applicable fees will be clearly disclosed before a transaction is confirmed. Currently, no platform fee is charged.

### 7. Prohibited Use
You agree not to use AngelVow to:
- Create fraudulent, misleading, or deceptive wishes or vaults
- Solicit funds for illegal activities
- Impersonate another person or entity
- Violate any applicable law or regulation
- Attempt to exploit, hack, or disrupt the platform or its smart contracts
- Launder money or finance terrorism
- Create wishes that promote hate, violence, or discrimination

### 8. Disclaimer of Warranties
AngelVow is provided "as is" without warranties of any kind. We do not guarantee that the platform will be error-free, that wishes will be funded, or that smart contracts will be free from bugs.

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
BlindspotLab / AngelVow
Email: support@angelvow.xyz
X: @mojeebeth
Website: angelvow.xyz`

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    if (line.startsWith("## ")) return (
      <h1 key={i} className="text-3xl sm:text-4xl font-semibold mb-6 mt-2"
        style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
        {line.replace("## ", "")}
      </h1>
    )
    if (line.startsWith("### ")) return (
      <h2 key={i} className="text-lg font-semibold mt-8 mb-3"
        style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5A623" }}>
        {line.replace("### ", "")}
      </h2>
    )
    if (line.startsWith("- ")) return (
      <li key={i} className="text-sm leading-relaxed ml-4 list-disc"
        style={{ color: "rgba(255,255,255,0.55)" }}>
        {line.replace("- ", "").replace(/\*\*(.*?)\*\*/g, "$1")}
      </li>
    )
    if (line.startsWith("**") && line.endsWith("**")) return (
      <p key={i} className="text-sm font-semibold mt-4 mb-1"
        style={{ color: "rgba(255,255,255,0.7)" }}>
        {line.replace(/\*\*(.*?)\*\*/g, "$1")}
      </p>
    )
    if (line.trim() === "") return <div key={i} className="h-2" />
    return (
      <p key={i} className="text-sm leading-relaxed"
        style={{ color: "rgba(255,255,255,0.5)" }}>
        {line.replace(/\*\*(.*?)\*\*/g, "$1")}
      </p>
    )
  })
}

export default function LegalPage() {
  const [tab, setTab] = useState<"privacy" | "terms">("privacy")

  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Header */}
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(245,166,35,0.6)" }}>
          Legal
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          Policies
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-10">
        {(["privacy", "terms"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className="px-4 py-2 rounded-lg text-xs font-mono tracking-wide transition-all capitalize"
            style={{
              background: tab === t ? "rgba(245,166,35,0.15)" : "rgba(255,255,255,0.04)",
              color: tab === t ? "#F5A623" : "rgba(255,255,255,0.4)",
              border: tab === t ? "1px solid rgba(245,166,35,0.3)" : "1px solid rgba(255,255,255,0.06)",
            }}>
            {t === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="rounded-2xl p-8"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="flex flex-col gap-1">
          {renderMarkdown(tab === "privacy" ? PRIVACY : TERMS)}
        </div>
      </div>

      <p className="text-center font-mono text-xs mt-8" style={{ color: "rgba(255,255,255,0.2)" }}>
        Questions? <a href="mailto:mojeeb.eth@gmail.com" className="underline" style={{ color: "rgba(245,166,35,0.5)" }}>mojeeb.eth@gmail.com</a>
      </p>
    </div>
  )
}
