import Link from "next/link"

type Wish = {
  id: string
  title: string
  goalAmount: string
  raisedAmount: string
  status: string
  isUrgent: boolean
  createdAt: string | Date
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

export function ProfileWishes({ wishes }: { wishes: Wish[] }) {
  if (wishes.length === 0) return (
    <p className="font-mono text-sm py-8 text-center" style={{ color: "rgba(255,255,255,0.25)" }}>No wishes yet.</p>
  )
  return (
    <div className="flex flex-col gap-3">
      {wishes.map((w) => (
        <Link key={w.id} href={`/wish/${w.id}`}
          className="flex flex-col gap-3 px-5 py-4 rounded-xl"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-medium" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
              {w.title}
            </span>
            {w.isUrgent && (
              <span className="text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-full"
                style={{ background: "rgba(232,113,42,0.15)", color: "#E8712A" }}>Urgent</span>
            )}
          </div>
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
              <span>{Number(w.raisedAmount).toLocaleString()} USDC raised</span>
              <span>{pct(w.raisedAmount, w.goalAmount)}%</span>
            </div>
            <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full"
                style={{ width: `${pct(w.raisedAmount, w.goalAmount)}%`, background: "linear-gradient(90deg, #F5A623, #E8712A)" }} />
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
