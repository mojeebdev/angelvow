interface FundingProgressProps {
  raised: number | string
  goal: number | string
  showLabel?: boolean
}

export function FundingProgress({ raised, goal, showLabel = true }: FundingProgressProps) {
  const pct = Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
  const almostFunded = pct >= 75

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {showLabel && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: almostFunded ? "#27AE60" : "#E07B39" }}>
            ${Number(raised).toLocaleString()}
            <span style={{ fontSize: 11, fontWeight: 400, marginLeft: 4, color: "rgba(26,20,16,0.35)" }}>USDC</span>
          </span>
          <span style={{ fontSize: 11, color: "rgba(26,20,16,0.35)" }}>
            of ${Number(goal).toLocaleString()} · {pct}%
          </span>
        </div>
      )}
      <div className="progress-track">
        <div
          className={`progress-fill${almostFunded ? " funded" : ""}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
