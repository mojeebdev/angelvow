"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useAccount, useWriteContract } from "wagmi"
import { parseUnits } from "viem"
import { base } from "wagmi/chains"
import { ANGELVOW_VAULT_ADDRESS, ANGELVOW_VAULT_ABI } from "@/lib/blockchain/contracts"

export function VaultForm() {
  const router = useRouter()
  const { data: session } = useSession()
  const { address, isConnected } = useAccount()
  const { writeContractAsync } = useWriteContract()

  const [step, setStep] = useState<"idle" | "creating" | "saving">("idle")
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: "",
    description: "",
    contributionAmount: "",
    maxMembers: "",
    winnerCount: "",
    deadline: "",
  })

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const loading = step !== "idle"

  const buttonLabel = () => {
    if (step === "creating") return "Creating on-chain..."
    if (step === "saving") return "Saving vault..."
    return "Create Vault →"
  }

  async function handleSubmit() {
    if (!session?.user) { router.push("/login"); return }
    if (!form.name) { setError("Vault name is required."); return }
    if (!form.contributionAmount || Number(form.contributionAmount) <= 0) {
      setError("Contribution amount is required."); return
    }
    if (!form.maxMembers || Number(form.maxMembers) < 2) {
      setError("At least 2 max members required."); return
    }
    if (!form.winnerCount || Number(form.winnerCount) < 1) {
      setError("At least 1 winner required."); return
    }
    if (Number(form.winnerCount) >= Number(form.maxMembers)) {
      setError("Winners must be less than max members."); return
    }
    if (!form.deadline) { setError("Deadline is required."); return }
    if (!isConnected || !address) {
      setError("Connect your wallet to create a vault on-chain."); return
    }

    setError(null)

    try {
      const contributionRaw = parseUnits(form.contributionAmount, 6)
      const deadlineTimestamp = BigInt(Math.floor(new Date(form.deadline).getTime() / 1000))

      // Step 1: Create vault on-chain
      setStep("creating")
      const tx = await writeContractAsync({
        address: ANGELVOW_VAULT_ADDRESS,
        abi: ANGELVOW_VAULT_ABI,
        functionName: "createVault",
        args: [
          form.name,
          contributionRaw,
          BigInt(form.maxMembers),
          BigInt(form.winnerCount),
          deadlineTimestamp,
        ],
        chainId: base.id,
      })

      // Step 2: Save off-chain
      setStep("saving")
      const res = await fetch("/api/vaults", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          isPublic: true,
          contributionAmount: form.contributionAmount,
          maxMembers: Number(form.maxMembers),
          winnerCount: Number(form.winnerCount),
          deadline: form.deadline,
          txHash: tx,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message ?? "Failed to save vault")

      router.push(`/vaults`)
    } catch (err: any) {
      setError(err.shortMessage ?? err.message ?? "Something went wrong")
      setStep("idle")
    }
  }

  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(245,166,35,0.15)",
    borderRadius: "10px",
    color: "#F0E6D3",
    fontFamily: "var(--font-dm-mono), monospace",
    fontSize: "0.8rem",
    padding: "12px 14px",
    width: "100%",
    outline: "none",
  }

  const labelStyle = {
    display: "block",
    fontFamily: "var(--font-dm-mono), monospace",
    fontSize: "0.65rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "rgba(245,166,35,0.6)",
    marginBottom: "6px",
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <label style={labelStyle}>Vault name *</label>
        <input type="text" placeholder="e.g. Lagos Health Vault"
          value={form.name} onChange={(e) => set("name", e.target.value)}
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
      </div>

      <div>
        <label style={labelStyle}>Description</label>
        <textarea placeholder="What is this vault for? Who should join?"
          value={form.description} onChange={(e) => set("description", e.target.value)}
          rows={3} style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label style={labelStyle}>Contribution per person (USDC) *</label>
          <div className="relative">
            <input type="number" placeholder="e.g. 50" min="1" step="0.01"
              value={form.contributionAmount} onChange={(e) => set("contributionAmount", e.target.value)}
              style={{ ...inputStyle, paddingRight: "56px" }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono"
              style={{ color: "rgba(245,166,35,0.5)" }}>USDC</span>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Deadline *</label>
          <input type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)}
            style={{ ...inputStyle, colorScheme: "dark" }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label style={labelStyle}>Max members *</label>
          <input type="number" placeholder="e.g. 10" min="2" step="1"
            value={form.maxMembers} onChange={(e) => set("maxMembers", e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
        </div>
        <div>
          <label style={labelStyle}>Number of winners *</label>
          <input type="number" placeholder="e.g. 3" min="1" step="1"
            value={form.winnerCount} onChange={(e) => set("winnerCount", e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(245,166,35,0.15)")} />
        </div>
      </div>

      <div className="px-4 py-3 rounded-xl text-xs font-mono leading-relaxed"
        style={{ background: "rgba(245,166,35,0.05)", border: "1px solid rgba(245,166,35,0.1)", color: "rgba(255,255,255,0.4)" }}>
        ⬡ Everyone pays the same fixed amount to join. After the deadline, winners are selected randomly and split the pool equally. No admin — fully on-chain.
      </div>

      {!isConnected && (
        <p className="text-xs font-mono px-4 py-3 rounded-lg"
          style={{ background: "rgba(232,113,42,0.08)", color: "rgba(232,113,42,0.8)", border: "1px solid rgba(232,113,42,0.15)" }}>
          Connect your wallet — vaults are deployed on Base Mainnet.
        </p>
      )}

      {error && (
        <p className="text-xs font-mono px-4 py-3 rounded-lg"
          style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.2)" }}>
          {error}
        </p>
      )}

      <button onClick={handleSubmit} disabled={loading}
        className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold tracking-wide transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-50"
        style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
        {buttonLabel()}
      </button>

      <p className="text-center text-xs font-mono" style={{ color: "rgba(255,255,255,0.2)" }}>
        Creates a vault on Base Mainnet · 1 transaction required
      </p>
    </div>
  )
}
