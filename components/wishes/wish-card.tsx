import Link from "next/link"
import { FundingProgress } from "@/components/wishes/funding-progress"
import { UrgencyBadge } from "@/components/wishes/urgency-badge"
import type { Wish } from "@/types/wish"

type WishWithMeta = Wish & {
  user: { name: string | null; username: string | null }
  vault?: { name: string } | null
  _count?: { donations: number }
}

export function WishCard({ wish }: { wish: WishWithMeta }) {
  return (
    <Link href={`/wish/${wish.id}`} className="group block">
      <article
        className="relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl"
        style={{
          background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)",
          borderColor: wish.isUrgent ? "rgba(232,113,42,0.4)" : "rgba(245,166,35,0.12)",
          boxShadow: wish.isUrgent
            ? "0 0 0 1px rgba(232,113,42,0.15), 0 4px 24px rgba(0,0,0,0.4)"
            : "0 4px 24px rgba(0,0,0,0.3)",
        }}
      >
        <div className="absolute top-4 right-4">
          <UrgencyBadge urgent={wish.isUrgent} />
        </div>

        <div className="flex flex-col flex-1 p-6 gap-4">
          {wish.vault && (
            <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded self-start"
              style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)" }}>
              ⬡ {wish.vault.name}
            </span>
          )}

          <h2 className="text-xl leading-snug font-semibold pr-16"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            {wish.title}
          </h2>

          <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "rgba(255,255,255,0.45)" }}>
            {wish.description}
          </p>

          <div className="mt-auto pt-2 flex flex-col gap-3">
            <FundingProgress raised={wish.raisedAmount} goal={wish.goalAmount} />
            <div className="flex justify-between text-xs font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>
              <span>{wish.user.name ?? "Anonymous"} · {wish._count?.donations ?? 0} donors</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
