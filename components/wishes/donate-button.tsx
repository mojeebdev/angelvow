"use client"

interface DonateButtonProps {
  onClick: () => void
  remaining: number
  disabled?: boolean
}

export function DonateButton({ onClick, remaining, disabled }: DonateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-3.5 rounded-xl text-sm font-mono font-semibold tracking-wide transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-40"
      style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117" }}
    >
      Fulfill this wish — {remaining.toLocaleString()} USDC needed
    </button>
  )
}
