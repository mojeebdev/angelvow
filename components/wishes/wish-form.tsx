"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useAccount, useWriteContract } from "wagmi"
import { parseUnits } from "viem"
import { base } from "wagmi/chains"
import { ANGELVOW_WISH_ADDRESS, ANGELVOW_WISH_ABI } from "@/lib/blockchain/contracts"

const CATEGORIES = ["Medical", "Education", "Business", "Creative", "Emergency", "Other"]

const inputStyle: React.CSSProperties = {
  background: "#fff",
  border: "1px solid rgba(26,20,16,0.15)",
  borderRadius: 10,
  color: "#1A1410",
  fontFamily: "var(--font-jakarta), sans-serif",
  fontSize: 14,
  padding: "11px 14px",
  width: "100%",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "rgba(26,20,16,0.5)",
  marginBottom: 7,
}

export function WishForm() {
  const router = useRouter()
  const { data: session } = useSession()
  const { address, isConnected } = useAccount()
  const { writeContractAsync } = useWriteContract()

  const [step, setStep] = useState<"idle" | "approving" | "creating" | "saving">("idle")
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: "", description: "", goalAmount: "",
    deadline: "", category: "", isUrgent: false, isAnonymous: false,
  })

  function set(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const loading = step !== "idle"

  const buttonLabel = () => {
    if (step === "approving") return "Approving USDC..."
    if (step === "creating") return "Creating on-chain..."
    if (step === "saving") return "Saving wish..."
    return "Publish Wish"
  }

  async function handleSubmit() {
    if (!session?.user) { router.push("/login"); return }
    if (!form.title || !form.description || !form.goalAmount) {
      setError("Title, description, and goal amount are required."); return
    }
    if (!isConnected || !address) {
      setError("Connect your wallet to publish a wish on-chain."); return
    }
    if (!form.deadline) {
      setError("A deadline is required for on-chain wishes."); return
    }
    setError(null)
        try {
      const goalAmountRaw = parseUnits(form.goalAmount, 6)
      const deadlineTimestamp = BigInt(Math.floor(new Date(form.deadline).getTime() / 1000))
      
      setStep("creating")
      const tx = await writeContractAsync({
        address: ANGELVOW_WISH_ADDRESS,
        abi: ANGELVOW_WISH_ABI,
        functionName: "createWish",
        args: [goalAmountRaw, deadlineTimestamp],
        chainId: base.id,
      })

      setStep("saving")
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, onChainId: null, status: "ACTIVE" }), 
      })
      
      const data = await res.json()
      if (!res.ok) throw new Error(data.message ?? "Failed to save wish")
      
      if (data.wish?.id) {
        router.push(`/wish/${data.wish.id}`)
      }
    } catch (err: any) {
      setError(err.shortMessage ?? err.message ?? "Something went wrong")
      setStep("idle")
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>

      <div>
        <label style={labelStyle}>Wish title *</label>
        <input type="text" placeholder="e.g. Hip surgery for my mother"
          value={form.title} onChange={(e) => set("title", e.target.value)}
          style={inputStyle}
          onFocus={(e) => { e.target.style.borderColor = "#E07B39"; e.target.style.boxShadow = "0 0 0 3px rgba(224,123,57,0.1)" }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(26,20,16,0.15)"; e.target.style.boxShadow = "none" }} />
      </div>

      <div>
        <label style={labelStyle}>Tell your story *</label>
        <textarea placeholder="Explain what you need, why you need it, and how the funds will be used..."
          value={form.description} onChange={(e) => set("description", e.target.value)}
          rows={5} style={{ ...inputStyle, resize: "vertical", lineHeight: "1.65" }}
          onFocus={(e) => { e.target.style.borderColor = "#E07B39"; e.target.style.boxShadow = "0 0 0 3px rgba(224,123,57,0.1)" }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(26,20,16,0.15)"; e.target.style.boxShadow = "none" }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={labelStyle}>Goal amount (USDC) *</label>
          <div style={{ position: "relative" }}>
            <input type="number" placeholder="0.00" min="1" step="0.01"
              value={form.goalAmount} onChange={(e) => set("goalAmount", e.target.value)}
              style={{ ...inputStyle, paddingRight: 56 }}
              onFocus={(e) => { e.target.style.borderColor = "#E07B39"; e.target.style.boxShadow = "0 0 0 3px rgba(224,123,57,0.1)" }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(26,20,16,0.15)"; e.target.style.boxShadow = "none" }} />
            <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 11, fontWeight: 600, color: "#E07B39" }}>USDC</span>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Deadline *</label>
          <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)}
            style={inputStyle}
            onFocus={(e) => { e.target.style.borderColor = "#E07B39"; e.target.style.boxShadow = "0 0 0 3px rgba(224,123,57,0.1)" }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(26,20,16,0.15)"; e.target.style.boxShadow = "none" }} />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Category</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => set("category", form.category === cat ? "" : cat)}
              style={{
                padding: "7px 16px", borderRadius: 100, fontSize: 13, cursor: "pointer",
                background: form.category === cat ? "rgba(224,123,57,0.12)" : "#fff",
                color: form.category === cat ? "#E07B39" : "rgba(26,20,16,0.5)",
                border: form.category === cat ? "1px solid rgba(224,123,57,0.35)" : "1px solid rgba(26,20,16,0.12)",
                fontWeight: form.category === cat ? 600 : 400,
                transition: "all 0.15s",
              }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { key: "isUrgent", label: "Mark as urgent", sub: "Highlights your wish in the feed" },
          { key: "isAnonymous", label: "Post anonymously", sub: "Your name won't appear on the wish" },
        ].map(({ key, label, sub }) => (
          <button key={key} onClick={() => set(key, !form[key as keyof typeof form])}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 18px", borderRadius: 12, cursor: "pointer",
              background: "#fff", border: "1px solid rgba(26,20,16,0.1)",
              transition: "border-color 0.15s",
            }}>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontSize: 14, fontWeight: 500, color: "#1A1410" }}>{label}</p>
              <p style={{ fontSize: 12, color: "rgba(26,20,16,0.4)", marginTop: 2 }}>{sub}</p>
            </div>
            <div style={{
              width: 42, height: 24, borderRadius: 100, flexShrink: 0,
              background: form[key as keyof typeof form] ? "#E07B39" : "rgba(26,20,16,0.12)",
              position: "relative", transition: "background 0.2s",
            }}>
              <div style={{
                position: "absolute", top: 3, width: 18, height: 18, borderRadius: "50%",
                background: "#fff", transition: "left 0.2s",
                left: form[key as keyof typeof form] ? 21 : 3,
                boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
              }} />
            </div>
          </button>
        ))}
      </div>

      {!isConnected && (
        <div style={{
          padding: "13px 16px", borderRadius: 10, fontSize: 13,
          background: "rgba(224,123,57,0.08)", color: "#C9672A",
          border: "1px solid rgba(224,123,57,0.2)",
        }}>
          Connect your wallet — wishes are created on Base Mainnet.
        </div>
      )}

      {error && (
        <div style={{
          padding: "13px 16px", borderRadius: 10, fontSize: 13,
          background: "#FEE8E0", color: "#C44E1A",
          border: "1px solid rgba(196,78,26,0.2)",
        }}>
          {error}
        </div>
      )}

      <button onClick={handleSubmit} disabled={loading}
        className="btn-primary"
        style={{
          width: "100%", justifyContent: "center",
          padding: "14px 20px", fontSize: 14, borderRadius: 12,
          opacity: loading ? 0.6 : 1,
        }}>
        {loading && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: "spin 1s linear infinite" }}>
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3"/>
            <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
        {buttonLabel()}
      </button>

      <p style={{ textAlign: "center", fontSize: 12, color: "rgba(26,20,16,0.35)" }}>
        Creates a wish on Base Mainnet · 1 transaction required
      </p>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
