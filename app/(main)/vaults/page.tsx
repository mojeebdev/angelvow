"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { VaultCard } from "@/components/vaults/vault-card"

// Updated to match your Prisma Schema perfectly with Slugs
type Vault = {
  id: string
  slug: string // Added slug for clean linking
  name: string
  description: string | null
  imageUrl: string | null
  isPublic: boolean
  status: "ACTIVE" | "CLOSED" | "DISTRIBUTING"
  contractAddress: string | null
  chainId: number | null
  ownerId: string
  owner: { name: string | null }
  _count: { members: number; wishes: number }
  createdAt: string
  updatedAt: string
}

export default function VaultsPage() {
  const [vaults, setVaults] = useState<Vault[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/vaults")
      .then(r => r.json())
      .then(d => setVaults(d.vaults ?? []))
      .catch(err => console.error("Error fetching vaults:", err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        padding: "56px 28px 48px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#E07B39", marginBottom: 14 }}>
            Community Pools
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
            <div>
              <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(38px, 5vw, 56px)", fontWeight: 400, color: "#1A1410", marginBottom: 10 }}>
                Vaults
              </h1>
              <p style={{ fontSize: 14, color: "rgba(26,20,16,0.5)" }}>
                Pool funds together and fund wishes as a community.
              </p>
            </div>
            <Link href="/vaults/create" className="btn-primary">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M6.5 1v11M1 6.5h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              Create Vault
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 28px 80px" }}>
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{ height: 200, borderRadius: 16, background: "rgba(26,20,16,0.04)", animation: "pulse 1.5s ease-in-out infinite" }} />
            ))}
          </div>
        ) : vaults.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 0", textAlign: "center" }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              border: "1.5px dashed rgba(224,123,57,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 20, fontSize: 24,
            }}>⬡</div>
            <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 24, fontWeight: 400, color: "rgba(26,20,16,0.3)", marginBottom: 10 }}>
              No vaults yet
            </p>
            <Link href="/vaults/create" style={{ fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none" }}>
              Create the first one →
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {vaults.map(v => (
              <VaultCard key={v.id} vault={v} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}