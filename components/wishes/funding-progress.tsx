interface FundingProgressProps {
  raised: number | string
  goal: number | string
  showLabel?: boolean
}

export function FundingProgress({ raised, goal, showLabel = true }: FundingProgressProps) {
  const pct = Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
  const almostFunded = pct >= 75

  return (
    <div className="flex flex-col gap-2">
      {showLabel && (
        <div className="flex justify-between items-baseline">
          <span className="font-mono text-sm" style={{ color: "#F5A623" }}>
            {Number(raised).toLocaleString()} USDC
          </span>
          <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            of {Number(goal).toLocaleString()} goal · {pct}%
          </span>
        </div>
      )}
      <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: almostFunded
              ? "linear-gradient(90deg, #F5A623, #E8712A)"
              : "linear-gradient(90deg, rgba(245,166,35,0.5), rgba(245,166,35,0.8))",
          }} />
      </div>
    </div>
  )
}
