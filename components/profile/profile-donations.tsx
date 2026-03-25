import Link from "next/link"

type Donation = {
  id: string
  amount: string
  createdAt: string | Date
  wish: { id: string; title: string }
}

export function ProfileDonations({ donations }: { donations: Donation[] }) {
  if (donations.length === 0) return (
    <p className="font-mono text-sm py-8 text-center" style={{ color: "rgba(255,255,255,0.25)" }}>No donations yet.</p>
  )
  return (
    <div className="flex flex-col gap-3">
      {donations.map((d) => (
        <Link key={d.id} href={`/wish/${d.wish.id}`}
          className="flex items-center justify-between px-5 py-3.5 rounded-xl"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            {d.wish.title}
          </p>
          <span className="font-mono text-sm shrink-0" style={{ color: "#F5A623" }}>
            +{Number(d.amount).toLocaleString()} USDC
          </span>
        </Link>
      ))}
    </div>
  )
}
