export function LoadingState({ rows = 3 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-4 py-4">
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="h-20 rounded-2xl animate-pulse" style={{ background: "rgba(255,255,255,0.03)" }} />
      ))}
    </div>
  )
}
