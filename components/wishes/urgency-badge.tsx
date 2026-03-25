export function UrgencyBadge({ urgent }: { urgent: boolean }) {
  if (!urgent) return null
  return (
    <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full"
      style={{ background: "rgba(232,113,42,0.15)", color: "#E8712A", border: "1px solid rgba(232,113,42,0.3)" }}>
      Urgent
    </span>
  )
}
