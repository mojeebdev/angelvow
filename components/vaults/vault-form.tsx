"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useAccount, useWriteContract } from "wagmi"
import { parseUnits } from "viem"
import { base } from "wagmi/chains"
import { ANGELVOW_VAULT_ADDRESS, ANGELVOW_VAULT_ABI } from "@/lib/blockchain/contracts"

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

export function VaultForm() {
  const router = useRouter()
  const { data: session } = useSession()
  const { address, isConnected } = useAccount()
  const { writeContractAsync } = useWriteContract()

  const [step, setStep] = useState<"idle" | "creating" | "saving">("idle")
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: "", description: "", contributionAmount: "",
    maxMembers: "", winnerCount: "", deadline: "",
  })

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const loading = step !== "idle"

  const buttonLabel = () => {
    if (step === "creating") return "Creating on-chain..."
    if (step === "saving") return "Saving vault..."
    return "Create Vault"
  }

  async function handleSubmit() {
    if (!session?.user) { router.push("/login"); return }
    if (!form.name) { setError("Vault name is required."); return }
    if (!form.contributionAmount || Number(form.contributionAmount) <= 0) { setError("Contribution amount is required."); return }
    if (!form.maxMembers || Number(form.maxMembers) < 2) { setError("At least 2 max members required."); return }
    if (!form.winnerCount || Number(form.winnerCount) < 1) { setError("At least 1 winner required."); return }
    if (Number(form.winnerCount) >= Number(form.maxMembers)) { setError("Winners must be less than max members."); return }
    if (!form.deadline) { setError("Deadline is required."); return }
    if (!isConnected || !address) { setError("Connect your wallet to create a vault on-chain."); return }

    setError(null)
    try {
      const contributionRaw = parseUnits(form.contributionAmount, 6)
      const deadlineTimestamp = BigInt(Math.floor(new Date(form.deadline).getTime() / 1000))
      setStep("creating")
      const tx = await writeContractAsync({
        address: ANGELVOW_VAULT_ADDRESS,
        abi: ANGELVOW_VAULT_ABI,
        functionName: "createVault",
        args: [form.name, contributionRaw, BigInt(form.maxMembers), BigInt(form.winnerCount), deadlineTimestamp],
        chainId: base.id,
      })
      setStep("saving")
      const res = await fetch("/api/vaults", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, description: form.description, isPublic: true,
          contributionAmount: form.contributionAmount, maxMembers: Number(form.maxMembers),
          winnerCount: Number(form.winnerCount), deadline: form.deadline, txHash: tx,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message ?? "Failed to save vault")
      router.push("/vaults")
    } catch (err: any) {
      setError(err.shortMessage ?? err.message ?? "Something went wrong")
      setStep("idle")
    }
  }

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "#E07B39"
    e.target.style.boxShadow = "0 0 0 3px rgba(224,123,57,0.1)"
  }
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = "rgba(26,20,16,0.15)"
    e.target.style.boxShadow = "none"
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>

      <div>
        <label style={labelStyle}>Vault name *</label>
        <input type="text" placeholder="e.g. Lagos Health Vault"
          value={form.name} onChange={(e) => set("name", e.target.value)}
          style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
      </div>

      <div>
        <label style={labelStyle}>Description</label>
        <textarea placeholder="What is this vault for? Who should join?"
          value={form.description} onChange={(e) => set("description", e.target.value)}
          rows={3} style={{ ...inputStyle, resize: "vertical", lineHeight: "1.65" }}
          onFocus={focusInput} onBlur={blurInput} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={labelStyle}>Contribution per person (USDC) *</label>
          <div style={{ position: "relative" }}>
            <input type="number" placeholder="e.g. 50" min="1" step="0.01"
              value={form.contributionAmount} onChange={(e) => set("contributionAmount", e.target.value)}
              style={{ ...inputStyle, paddingRight: 56 }}
              onFocus={focusInput} onBlur={blurInput} />
            <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 11, fontWeight: 600, color: "#E07B39" }}>USDC</span>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Deadline *</label>
          <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)}
            style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={labelStyle}>Max members *</label>
          <input type="number" placeholder="e.g. 10" min="2" step="1"
            value={form.maxMembers} onChange={(e) => set("maxMembers", e.target.value)}
            style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
        </div>
        <div>
          <label style={labelStyle}>Number of winners *</label>
          <input type="number" placeholder="e.g. 3" min="1" step="1"
            value={form.winnerCount} onChange={(e) => set("winnerCount", e.target.value)}
            style={inputStyle} onFocus={focusInput} onBlur={blurInput} />
        </div>
      </div>

      <div style={{
        padding: "13px 16px", borderRadius: 12, fontSize: 13, lineHeight: 1.65,
        background: "rgba(224,123,57,0.06)", border: "1px solid rgba(224,123,57,0.15)",
        color: "rgba(26,20,16,0.55)",
      }}>
        ⬡ Everyone pays the same fixed amount to join. After the deadline, winners are selected randomly and split the pool equally. No admin — fully on-chain.
      </div>

      {!isConnected && (
        <div style={{ padding: "13px 16px", borderRadius: 10, fontSize: 13, background: "rgba(224,123,57,0.08)", color: "#C9672A", border: "1px solid rgba(224,123,57,0.2)" }}>
          Connect your wallet — vaults are deployed on Base Mainnet.
        </div>
      )}

      {error && (
        <div style={{ padding: "13px 16px", borderRadius: 10, fontSize: 13, background: "#FEE8E0", color: "#C44E1A", border: "1px solid rgba(196,78,26,0.2)" }}>
          {error}
        </div>
      )}

      <button onClick={handleSubmit} disabled={loading}
        className="btn-primary"
        style={{ width: "100%", justifyContent: "center", padding: "14px 20px", fontSize: 14, borderRadius: 12, opacity: loading ? 0.6 : 1 }}>
        {loading && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: "spin 1s linear infinite" }}>
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3"/>
            <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
        {buttonLabel()}
      </button>

      <p style={{ textAlign: "center", fontSize: 12, color: "rgba(26,20,16,0.35)" }}>
        Creates a vault on Base Mainnet · 1 transaction required
      </p>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
