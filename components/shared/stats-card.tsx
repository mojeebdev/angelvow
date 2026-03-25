interface StatsCardProps {
  label: string
  value: string | number
}

export function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div className="rounded-xl px-4 py-4 text-center"
      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
      <p className="font-mono text-lg font-medium" style={{ color: "#F5A623" }}>{value}</p>
      <p className="font-mono text-[10px] mt-1" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
    </div>
  )
}
