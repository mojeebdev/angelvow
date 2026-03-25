import Link from "next/link"

type Vault = {
  id: string
  name: string
  _count: { members: number }
}

export function ProfileVaults({ vaults }: { vaults: Vault[] }) {
  if (vaults.length === 0) return (
    <p className="font-mono text-sm py-8 text-center" style={{ color: "rgba(255,255,255,0.25)" }}>No vaults yet.</p>
  )
  return (
    <div className="flex flex-col gap-3">
      {vaults.map((v) => (
        <Link key={v.id} href={`/vaults/${v.id}`}
          className="flex items-center justify-between px-5 py-3.5 rounded-xl"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
          <div className="flex items-center gap-3">
            <span style={{ color: "rgba(245,166,35,0.5)" }}>⬡</span>
            <span className="text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>{v.name}</span>
          </div>
          <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{v._count.members} members</span>
        </Link>
      ))}
    </div>
  )
}
