"use client"

import { useState } from "react"
import Link from "next/link"

type VaultWithMeta = {
  id: string
  slug: string
  name: string
  description?: string | null
  owner?: { name: string | null } 
  _count?: { members: number; wishes: number }
  imageUrl?: string | null
  isPublic?: boolean
  status?: string
  contractAddress?: string | null
}

export function VaultCard({ vault }: { vault: VaultWithMeta }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link 
      href={`/vaults/${vault.slug}`} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        textDecoration: "none", 
        display: "block", 
        height: "100%" 
      }}
    >
      <article 
        style={{
          background: "#fff",
          border: "1px solid rgba(26,20,16,0.07)",
          borderRadius: 16,
          padding: 22,
          height: "100%",
          display: "flex", 
          flexDirection: "column",
          boxShadow: isHovered 
            ? "0 6px 24px rgba(26,20,16,0.1)" 
            : "0 1px 3px rgba(26,20,16,0.05)",
          transform: isHovered ? "translateY(-2px)" : "translateY(0)",
          transition: "transform 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s ease",
          cursor: "pointer",
        }}
      >
        {/* Icon */}
        <div style={{
          width: 44, 
          height: 44, 
          borderRadius: 12,
          background: isHovered ? "rgba(224,123,57,0.15)" : "rgba(224,123,57,0.1)",
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center",
          marginBottom: 14, 
          fontSize: 20,
          transition: "background 0.2s ease",
        }}>
          ⬡
        </div>

        <h2 style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 18, 
          fontWeight: 400, 
          color: "#1A1410", 
          marginBottom: 8,
        }}>
          {vault.name}
        </h2>

        {vault.description && (
          <p style={{
            fontSize: 12, 
            lineHeight: 1.65, 
            color: "rgba(26,20,16,0.5)",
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
          display: "flex", 
          gap: 12,
          paddingTop: 14, 
          borderTop: "1px solid rgba(26,20,16,0.06)",
          fontSize: 11, 
          color: "rgba(26,20,16,0.4)",
          fontWeight: 500,
          letterSpacing: "0.02em",
        }}>
          <span>{vault._count?.members ?? 0} MEMBERS</span>
          <span>·</span>
          <span>{vault._count?.wishes ?? 0} WISHES</span>
          {vault.owner?.name && (
            <>
              <span>·</span>
              <span style={{ color: "rgba(26,20,16,0.3)" }}>BY {vault.owner.name.toUpperCase()}</span>
            </>
          )}
        </div>
      </article>
    </Link>
  )
}