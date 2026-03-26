import Link from "next/link"
import type { Vault } from "@/types/vault"

type VaultWithMeta = Vault & {
  _count?: { members: number; wishes: number }
  owner?: { id: string; name: string | null; username: string | null; image: string | null }
}

export function VaultCard({ vault }: { vault: VaultWithMeta }) {
  return (
    <Link href={`/vaults/${vault.id}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
      <article style={{
        background: "#fff",
        border: "1px solid rgba(26,20,16,0.07)",
        borderRadius: 16,
        padding: 22,
        height: "100%",
        display: "flex", flexDirection: "column",
        boxShadow: "0 1px 3px rgba(26,20,16,0.05)",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
      }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"
          ;(e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(26,20,16,0.1)"
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.transform = "translateY(0)"
          ;(e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(26,20,16,0.05)"
        }}
      >
        {/* Icon */}
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: "rgba(224,123,57,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 14, fontSize: 20,
        }}>
          ⬡
        </div>

        <h2 style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 18, fontWeight: 400, color: "#1A1410", marginBottom: 8,
        }}>
          {vault.name}
        </h2>

        {vault.description && (
          <p style={{
            fontSize: 12, lineHeight: 1.65, color: "rgba(26,20,16,0.5)",
            marginBottom: 16,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {vault.description}
          </p>
        )}

        <div style={{
          marginTop: "auto",
          display: "flex", gap: 16,
          paddingTop: 14, borderTop: "1px solid rgba(26,20,16,0.06)",
          fontSize: 12, color: "rgba(26,20,16,0.4)",
        }}>
          <span>{vault._count?.members ?? 0} members</span>
          <span>·</span>
          <span>{vault._count?.wishes ?? 0} wishes</span>
          {vault.owner?.name && (
            <>
              <span>·</span>
              <span>by {vault.owner.name}</span>
            </>
          )}
        </div>
      </article>
    </Link>
  )
}
