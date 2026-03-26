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
  totalRaised?: number
  imageUrl?: string | null
  isPublic?: boolean
  status?: string
  contractAddress?: string | null
}

function formatRaised(amount?: number) {
  if (!amount) return "$0"
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`
  return `$${amount.toLocaleString()}`
}

export function VaultCard({ vault }: { vault: VaultWithMeta }) {
  const [isHovered, setIsHovered] = useState(false)
  const isPublic = vault.isPublic !== false

  return (
    <Link
      href={`/vaults/${vault.slug}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ textDecoration: "none", display: "block", height: "100%" }}
    >
      <article style={{
        background: "#fff",
        border: isHovered
          ? "0.5px solid rgba(245,166,35,0.35)"
          : "0.5px solid rgba(26,20,16,0.08)",
        borderRadius: 14,
        padding: 20,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxShadow: isHovered ? "0 4px 20px rgba(245,166,35,0.08)" : "none",
        transition: "border-color 0.18s ease, box-shadow 0.18s ease",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Top accent bar on hover */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: 2,
          background: isHovered ? "linear-gradient(90deg, #F5A623, #E8712A)" : "transparent",
          borderRadius: "14px 14px 0 0",
          transition: "background 0.18s ease",
        }} />

        {/* Icon row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
            <path
              d="M21 4L36.5 13V29L21 38L5.5 29V13L21 4Z"
              stroke="#F5A623" strokeWidth="0.8"
              fill="rgba(245,166,35,0.07)"
            />
            <path
              d="M21 10L30.5 15.5V26.5L21 32L11.5 26.5V15.5L21 10Z"
              stroke="#F5A623" strokeWidth="0.5"
              fill="rgba(245,166,35,0.04)"
            />
          </svg>

          <span style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 9, fontWeight: 500, letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: isPublic ? "#B8880F" : "rgba(26,20,16,0.4)",
            background: isPublic ? "rgba(245,166,35,0.1)" : "rgba(26,20,16,0.05)",
            border: `0.5px solid ${isPublic ? "rgba(245,166,35,0.2)" : "rgba(26,20,16,0.1)"}`,
            padding: "3px 8px", borderRadius: 4,
          }}>
            {isPublic ? "Public" : "Private"}
          </span>
        </div>

        {/* Name */}
        <h2 style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: 22, fontWeight: 400, lineHeight: 1.15,
          color: "#1A1410", marginBottom: 6, letterSpacing: "-0.01em",
        }}>
          {vault.name}
        </h2>

        {/* Description */}
        {vault.description && (
          <p style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11, fontWeight: 300, lineHeight: 1.7,
            color: "rgba(26,20,16,0.5)", marginBottom: 18,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {vault.description}
          </p>
        )}

        {/* Stats footer */}
        <div style={{
          marginTop: "auto",
          borderTop: "0.5px solid rgba(26,20,16,0.07)",
          paddingTop: 12,
          display: "flex",
        }}>
          {[
            { num: vault._count?.members ?? 0, label: "Members" },
            { num: vault._count?.wishes ?? 0, label: "Wishes" },
            ...(vault.totalRaised !== undefined
              ? [{ num: formatRaised(vault.totalRaised), label: "Raised" }]
              : []),
          ].map((stat, i) => (
            <div key={i} style={{
              flex: 1,
              display: "flex", flexDirection: "column", gap: 2,
              borderLeft: i > 0 ? "0.5px solid rgba(26,20,16,0.07)" : "none",
              paddingLeft: i > 0 ? 14 : 0,
              marginLeft: i > 0 ? 14 : 0,
            }}>
              <div style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 16, fontWeight: 500,
                color: "#1A1410", letterSpacing: "-0.02em",
              }}>
                {stat.num}
              </div>
              <div style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 400, letterSpacing: "0.1em",
                textTransform: "uppercase", color: "rgba(26,20,16,0.35)",
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Owner */}
        {vault.owner?.name && (
          <div style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 10, color: "rgba(26,20,16,0.35)",
            marginTop: 10, letterSpacing: "0.04em",
          }}>
            Curated by{" "}
            <span style={{ color: "#F5A623" }}>
              {vault.owner.name}
            </span>
          </div>
        )}
      </article>
    </Link>
  )
}