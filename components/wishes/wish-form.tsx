"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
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

  const [step, setStep] = useState<"idle" | "creating" | "waiting" | "saving">("idle")
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: "", description: "", goalAmount: "",
    deadline: "", deadlineTime: "23:59", category: "", isUrgent: false, isAnonymous: false,
    image: ""
  })

  function set(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Math.random().toString(36).substring(2, 7);
  }

  async function handleSubmit() {
    if (!session?.user) { router.push("/login"); return }
    if (!form.title || !form.description || !form.goalAmount) {
      setError("Title, description, and goal amount are required."); return
    }
    if (!isConnected || !address) {
      setError("Connect your wallet to publish a wish on-chain."); return
    }
    
    setError(null)
    try {
      const goalAmountRaw = parseUnits(form.goalAmount, 6)
      const deadlineTimestamp = BigInt(Math.floor(new Date(`${form.deadline}T${form.deadlineTime}:00`).getTime() / 1000))
      
      setStep("creating")
      // 1. Contract Call
      const hash = await writeContractAsync({
        address: ANGELVOW_WISH_ADDRESS,
        abi: ANGELVOW_WISH_ABI,
        functionName: "createWish",
        args: [goalAmountRaw, deadlineTimestamp],
        chainId: base.id,
      })

      setStep("waiting")
      // In a real app, you'd use useWaitForTransactionReceipt to get the log/event for the onChainId
      // For now, we simulate the internal ID capture
      
      setStep("saving")
      const slug = generateSlug(form.title)
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...form, 
          slug,
          onChainId: 1, // This should ideally come from the tx receipt events
          status: "ACTIVE",
          userWallet: address 
        }), 
      })
      
      const data = await res.json()
      if (!res.ok) throw new Error(data.message ?? "Failed to save wish")
      
      router.push(`/wish/${slug}`)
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
          style={inputStyle} />
      </div>

      <div>
        <label style={labelStyle}>Tell your story *</label>
        <textarea placeholder="Explain what you need and how the funds will be used..."
          value={form.description} onChange={(e) => set("description", e.target.value)}
          rows={5} style={{ ...inputStyle, resize: "vertical" }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={labelStyle}>Goal (USDC) *</label>
          <div style={{ position: "relative" }}>
            <input type="number" placeholder="0.00"
              value={form.goalAmount} onChange={(e) => set("goalAmount", e.target.value)}
              style={{ ...inputStyle, paddingRight: 56 }} />
            <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 11, fontWeight: 600, color: "#E07B39" }}>USDC</span>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Deadline *</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)}
              style={{ ...inputStyle, flex: 1 }} />
            <input type="time" value={form.deadlineTime} onChange={(e) => set("deadlineTime", e.target.value)}
              style={{ ...inputStyle, width: 110, flex: "none" }} />
          </div>
        </div>
      </div>

      <div>
        <label style={labelStyle}>Category</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => set("category", form.category === cat ? "" : cat)}
              style={{
                padding: "7px 16px", borderRadius: 100, fontSize: 13,
                background: form.category === cat ? "rgba(224,123,57,0.12)" : "#fff",
                color: form.category === cat ? "#E07B39" : "rgba(26,20,16,0.5)",
                border: form.category === cat ? "1px solid rgba(224,123,57,0.35)" : "1px solid rgba(26,20,16,0.12)",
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
          { key: "isAnonymous", label: "Post anonymously", sub: "Hides your name from the public feed" },
        ].map(({ key, label, sub }) => (
          <button key={key} onClick={() => set(key, !form[key as keyof typeof form])}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 18px", borderRadius: 12, background: "#fff", border: "1px solid rgba(26,20,16,0.1)",
            }}>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontSize: 14, fontWeight: 500, color: "#1A1410" }}>{label}</p>
              <p style={{ fontSize: 12, color: "rgba(26,20,16,0.4)" }}>{sub}</p>
            </div>
            <div style={{
              width: 42, height: 24, borderRadius: 100,
              background: form[key as keyof typeof form] ? "#E07B39" : "rgba(26,20,16,0.12)",
              position: "relative",
            }}>
              <div style={{
                position: "absolute", top: 3, width: 18, height: 18, borderRadius: "50%",
                background: "#fff", left: form[key as keyof typeof form] ? 21 : 3,
                transition: "left 0.2s",
              }} />
            </div>
          </button>
        ))}
      </div>

      {error && <div style={{ color: "#C44E1A", fontSize: 13, background: "#FEE8E0", padding: 12, borderRadius: 8 }}>{error}</div>}

      <button onClick={handleSubmit} disabled={step !== "idle"}
        style={{
          width: "100%", background: "#E07B39", color: "#fff", padding: "16px", borderRadius: 12,
          fontWeight: 600, border: "none", cursor: step !== "idle" ? "not-allowed" : "pointer",
          opacity: step !== "idle" ? 0.7 : 1
        }}>
        {step === "creating" ? "Confirm in Wallet..." : step === "waiting" ? "Waiting for Base..." : step === "saving" ? "Finalizing..." : "Publish Wish"}
      </button>
    </div>
  )
}
