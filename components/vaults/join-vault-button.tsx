"use client"

interface JoinVaultButtonProps {
  onJoin: () => void
  isPending: boolean
  contributionAmount: number
  isMember: boolean
}

export function JoinVaultButton({ onJoin, isPending, contributionAmount, isMember }: JoinVaultButtonProps) {
  if (isMember) return (
    <div className="text-center px-4 py-3 rounded-xl"
      style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.15)" }}>
      <p className="font-mono text-xs" style={{ color: "rgba(245,166,35,0.8)" }}>✓ You are a member</p>
    </div>
  )
  return (
    <button onClick={onJoin} disabled={isPending}
      className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold transition-all hover:brightness-110 disabled:opacity-50"
      style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}>
      {isPending ? "Joining..." : `Join Vault — ${contributionAmount} USDC`}
    </button>
  )
}
