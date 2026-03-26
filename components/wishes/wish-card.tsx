"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

type Wish = {
  id: string
  slug: string
  title: string
  description: string
  goalAmount: string
  raisedAmount: string
  deadline: string | null
  isUrgent: boolean
  status: string
  user: { id: string; name: string | null; username: string | null; image: string | null }
  vault: { id: string; name: string } | null
  _count: { donations: number }
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  const diff = new Date(deadline).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function WishCard({ wish, index }: { wish: Wish; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  const progress = pct(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const almostFunded = progress >= 75

  return (
    <Link
      href={`/wish/${wish.slug}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ textDecoration: "none", display: "block", height: "100%" }}
    >
      <article
        className={`fade-up fade-up-${Math.min(index + 1, 3)}`}
        style={{
          background: "#fff",
          border: wish.isUrgent
            ? "0.5px solid rgba(232,113,42,0.2)"
            : isHovered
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
        }}
      >
        {/* Top accent bar */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: 2,
          background: wish.isUrgent
            ? "#E8712A"
            : isHovered
            ? "linear-gradient(90deg, #F5A623, #E8712A)"
            : "transparent",
          borderRadius: "14px 14px 0 0",
          transition: "background 0.18s ease",
        }} />

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            {wish.user.image ? (
              <Image
                src={wish.user.image}
                alt=""
                width={34}
                height={34}
                style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
              />
            ) : (
              <div style={{
                width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
                background: wish.isUrgent
                  ? "rgba(232,113,42,0.1)"
                  : almostFunded
                  ? "rgba(31,122,58,0.1)"
                  : "rgba(245,166,35,0.12)",
                border: `0.5px solid ${wish.isUrgent ? "rgba(232,113,42,0.3)" : almostFunded ? "rgba(31,122,58,0.25)" : "rgba(245,166,35,0.3)"}`,
                color: wish.isUrgent ? "#E8712A" : almostFunded ? "#1F7A3A" : "#F5A623",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-cormorant), serif",
                fontSize: 15, fontWeight: 500,
              }}>
                {wish.user.name?.[0]?.toUpperCase() ?? "?"}
              </div>
            )}
            <div>
              <div style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11, fontWeight: 500,
                color: "#1A1410", letterSpacing: "0.02em",
              }}>
                {wish.user.name ?? "Anonymous"}
              </div>
              <div style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 10, color: "rgba(26,20,16,0.4)",
                letterSpacing: "0.04em", marginTop: 1,
              }}>
                {wish._count?.donations ?? 0} donor{(wish._count?.donations ?? 0) !== 1 ? "s" : ""}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {wish.isUrgent && (
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 500, letterSpacing: "0.1em",
                padding: "3px 8px", borderRadius: 4, textTransform: "uppercase",
                background: "rgba(232,113,42,0.12)", color: "#E8712A",
                border: "0.5px solid rgba(232,113,42,0.3)",
              }}>Urgent</span>
            )}
            {almostFunded && !wish.isUrgent && (
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 500, letterSpacing: "0.1em",
                padding: "3px 8px", borderRadius: 4, textTransform: "uppercase",
                background: "rgba(31,122,58,0.1)", color: "#1F7A3A",
                border: "0.5px solid rgba(31,122,58,0.25)",
              }}>Almost funded</span>
            )}
            {wish.vault && (
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 500, letterSpacing: "0.1em",
                padding: "3px 8px", borderRadius: 4, textTransform: "uppercase",
                background: "rgba(245,166,35,0.1)", color: "#B8880F",
                border: "0.5px solid rgba(245,166,35,0.25)",
              }}>⬡ {wish.vault.name}</span>
            )}
          </div>
        </div>

        {/* Title */}
        <h2 style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: 21, fontWeight: 400, lineHeight: 1.2,
          color: "#1A1410", marginBottom: 8, letterSpacing: "-0.01em",
        }}>
          {wish.title}
        </h2>

        {/* Description */}
        <p style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: 11, fontWeight: 300, lineHeight: 1.7,
          color: "rgba(26,20,16,0.5)", marginBottom: 18,
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}>
          {wish.description}
        </p>

        {/* Footer */}
        <div style={{
          marginTop: "auto",
          borderTop: "0.5px solid rgba(26,20,16,0.07)",
          paddingTop: 14,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 17, fontWeight: 500, letterSpacing: "-0.02em",
              color: almostFunded ? "#1F7A3A" : "#F5A623",
            }}>
              ${Number(wish.raisedAmount).toLocaleString()}
              <span style={{ fontSize: 9, fontWeight: 400, marginLeft: 3, color: "rgba(26,20,16,0.35)", letterSpacing: "0.08em" }}>USDC</span>
            </span>
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 10, color: "rgba(26,20,16,0.35)", letterSpacing: "0.02em",
            }}>
              of ${Number(wish.goalAmount).toLocaleString()}
            </span>
          </div>

          <div style={{
            width: "100%", height: 2,
            background: "rgba(26,20,16,0.07)",
            borderRadius: 2, marginBottom: 9, overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              background: almostFunded ? "#1F7A3A" : "#F5A623",
              borderRadius: 2,
              transition: "width 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
            }} />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 10, color: "rgba(26,20,16,0.35)", letterSpacing: "0.04em",
            }}>
              {progress}% funded
            </span>
            {days !== null && (
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 10, letterSpacing: "0.04em",
                color: days <= 3 ? "#E8712A" : "rgba(26,20,16,0.35)",
                display: "flex", alignItems: "center", gap: 4,
              }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1"/>
                  <path d="M5 3v2l1.5 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
                {days === 0 ? "Ends today" : `${days}d left`}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}