"use client"
import { useState } from "react"

const PRIVACY = `AngelVow is a decentralized wishlist and charity platform built on Base Mainnet. We are committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights.

**Effective Date:** March 22, 2026
**Platform:** AngelVow (angelvow.xyz)
**Operated by:** BlindspotLab (blindspotlab.xyz)

### 1. Introduction
AngelVow is a decentralized wishlist and charity platform built on Base Mainnet. We are committed to protecting your privacy.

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
We retain your account data for as long as your account is active. You may request deletion of your off-chain data at any time by contacting us.

### 7. Cookies & Sessions
We use session cookies to keep you logged in. We do not use advertising or tracking cookies.

### 8. Your Rights
You have the right to access, correct, or delete your personal data. To exercise these rights, contact: mojeeb.eth@gmail.com

### 9. Children
AngelVow is not intended for users under the age of 18.

### 10. Contact
BlindspotLab / AngelVow
Email: mojeeb.eth@gmail.com
X: @mojeebeth`

const TERMS = `AngelVow is provided as a decentralized platform. By using it, you agree to these terms.

**Effective Date:** March 22, 2026
**Platform:** AngelVow (angelvow.xyz)
**Operated by:** BlindspotLab

### 1. Acceptance of Terms
By accessing or using AngelVow, you agree to be bound by these Terms. If you do not agree, do not use the platform.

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
Refunds are only available through the smart contract refund mechanism. A donor may claim a refund only if a wish's deadline has passed and its funding goal was not met. AngelVow does not process manual refunds outside of smart contract logic.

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
AngelVow is provided "as is" without warranties of any kind. We do not guarantee that the platform will be error-free or that wishes will be funded.

### 9. Limitation of Liability
To the maximum extent permitted by law, BlindspotLab and AngelVow shall not be liable for loss of funds due to smart contract interaction, user error, or actions of third-party wallet providers.

### 10. Dispute Resolution
Disputes shall be resolved by good faith negotiation, then binding arbitration. Class action lawsuits are expressly waived. Governing law: Federal Arbitration Act and applicable Nigerian law.

### 11. Intellectual Property
All AngelVow branding, design, and non-smart-contract code is the property of BlindspotLab. Smart contracts are open and verifiable on Basescan.

### 12. Termination
AngelVow reserves the right to suspend or terminate your account at any time for violation of these terms.

### 13. Contact
Email: support@angelvow.xyz
X: @mojeebeth
Website: angelvow.xyz`

type Section = { type: "h2" | "h3" | "p" | "li" | "meta"; text: string; bold?: string }

function parseContent(text: string): Section[] {
  const sections: Section[] = []
  const lines = text.split("\n")
  let isFirstPara = true
  for (const line of lines) {
    if (line.trim() === "") continue
    if (line.startsWith("### ")) {
      sections.push({ type: "h3", text: line.replace("### ", "") })
    } else if (line.startsWith("- ")) {
      sections.push({ type: "li", text: line.replace("- ", "").replace(/\*\*(.*?)\*\*/g, "$1") })
    } else if (line.startsWith("**") && line.includes(":")) {
      sections.push({ type: "meta", text: line.replace(/\*\*(.*?)\*\*/g, "$1") })
    } else {
      if (isFirstPara) {
        sections.push({ type: "h2", text: line.replace(/\*\*(.*?)\*\*/g, "$1") })
        isFirstPara = false
      } else {
        sections.push({ type: "p", text: line.replace(/\*\*(.*?)\*\*/g, "$1") })
      }
    }
  }
  return sections
}

function renderContent(text: string) {
  const sections = parseContent(text)
  const elements: React.ReactNode[] = []
  let liBuffer: string[] = []

  const flushList = (key: string) => {
    if (liBuffer.length === 0) return
    elements.push(
      <ul key={key} style={{ paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, margin: "12px 0" }}>
        {liBuffer.map((item, i) => (
          <li key={i} style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(26,20,16,0.6)" }}>{item}</li>
        ))}
      </ul>
    )
    liBuffer = []
  }

  sections.forEach((s, i) => {
    if (s.type !== "li") flushList(`list-${i}`)
    if (s.type === "h2") {
      elements.push(
        <p key={i} style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(26,20,16,0.55)", marginBottom: 8 }}>{s.text}</p>
      )
    } else if (s.type === "h3") {
      elements.push(
        <h3 key={i} style={{ fontFamily: "var(--font-playfair), serif", fontSize: 18, fontWeight: 400, color: "#1A1410", marginTop: 28, marginBottom: 10 }}>{s.text}</h3>
      )
    } else if (s.type === "meta") {
      elements.push(
        <p key={i} style={{ fontSize: 12, color: "rgba(26,20,16,0.4)", letterSpacing: "0.02em" }}>{s.text}</p>
      )
    } else if (s.type === "li") {
      liBuffer.push(s.text)
    } else {
      elements.push(
        <p key={i} style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(26,20,16,0.6)", marginBottom: 6 }}>{s.text}</p>
      )
    }
  })
  flushList("list-end")
  return elements
}

export default function LegalPage() {
  return (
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
            Privacy Policy
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 28px 80px" }}>
        <div style={{ padding: "32px", background: "#fff", border: "1px solid rgba(26,20,16,0.07)", borderRadius: 16 }}>
          {renderContent(PRIVACY)}
        </div>

        <p style={{ textAlign: "center", fontSize: 13, color: "rgba(26,20,16,0.4)", marginTop: 28 }}>
          Questions?{" "}
          <a href="mailto:mojeeb.eth@gmail.com" style={{ color: "#E07B39", textDecoration: "none" }}>
            mojeeb.eth@gmail.com
          </a>
        </p>
      </div>
    </div>
  )
}
