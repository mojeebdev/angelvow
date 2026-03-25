interface DistributionStatusProps {
  distributed: boolean
  expired: boolean
  daysLeft: number | null
}

export function DistributionStatus({ distributed, expired, daysLeft }: DistributionStatusProps) {
  if (distributed) return (
    <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
      style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.2)" }}>
      Distributed ✓
    </span>
  )
  if (expired) return (
    <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
      style={{ background: "rgba(232,113,42,0.1)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.2)" }}>
      Expired
    </span>
  )
  return (
    <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
      style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.6)", border: "1px solid rgba(245,166,35,0.12)" }}>
      {daysLeft === 0 ? "Ends today" : daysLeft ? `${daysLeft}d left` : "Active"}
    </span>
  )
}
