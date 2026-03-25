import Link from "next/link"
import { DistributionStatus } from "@/components/vaults/distribution-status"
import type { Vault } from "@/types/vault"

type VaultWithMeta = Vault & {
  owner?: { name: string | null; username: string | null }
  _count?: { wishes: number; members: number }
}

export function VaultCard({ vault }: { vault: VaultWithMeta }) {
  return (
    <Link href={`/vaults/${vault.id}`} className="group block">
      <article
        className="flex flex-col h-full rounded-2xl p-6 gap-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl"
        style={{
          background: "linear-gradient(160deg, #111827 0%, #0D1117 100%)",
          border: "1px solid rgba(245,166,35,0.1)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
            style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623" }}>⬡</div>
          <DistributionStatus
            distributed={vault.status === "CLOSED"}
            expired={false}
            daysLeft={null}
          />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold leading-snug mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
            {vault.name}
          </h3>
          {vault.description && (
            <p className="text-xs font-mono leading-relaxed line-clamp-2"
              style={{ color: "rgba(255,255,255,0.4)" }}>
              {vault.description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          {[
            { label: "Wishes", value: vault._count?.wishes ?? 0 },
            { label: "Members", value: vault._count?.members ?? 0 },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="font-mono text-sm font-medium" style={{ color: "#F5A623" }}>{value}</p>
              <p className="font-mono text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
            </div>
          ))}
        </div>

        {vault.contractAddress && (
          <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-1 rounded-full self-start"
            style={{ background: "rgba(245,166,35,0.08)", color: "rgba(245,166,35,0.5)", border: "1px solid rgba(245,166,35,0.12)" }}>
            On-chain ✓
          </span>
        )}
      </article>
    </Link>
  )
}
