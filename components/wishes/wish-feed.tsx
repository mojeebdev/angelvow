"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { WishCard } from "./wish-card"

export function WishFeed() {
  const [wishes, setWishes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/wishes")
      .then((r) => r.json())
      .then((d) => setWishes(d.wishes ?? []))
      .catch((err) => console.error("Failed to load wishes", err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            height: 320, 
            borderRadius: 16,
            background: "rgba(26,20,16,0.04)",
            animation: "pulse 1.5s ease-in-out infinite",
          }} />
        ))}
      </div>
    )
  }

  if (wishes.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "100px 0", textAlign: "center" }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          border: "1.5px dashed rgba(224,123,57,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 20,
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E07B39" strokeWidth="1.5" opacity="0.5">
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 style={{ fontFamily: "var(--font-playfair), serif", fontSize: 24, fontWeight: 400, color: "#1A1410", marginBottom: 8 }}>
          No wishes found
        </h3>
        <p style={{ fontSize: 14, color: "rgba(26,20,16,0.5)", marginBottom: 24, maxWidth: 300 }}>
          Be the spark that starts the flame. Create the first wish on the platform.
        </p>
        <Link href="/wish/create" className="btn-primary" style={{
          background: "#E07B39", color: "#fff", padding: "12px 24px", borderRadius: 12,
          fontSize: 14, fontWeight: 600, textDecoration: "none",
          display: "inline-flex", alignItems: "center", gap: 8,
        }}>
          Create a Wish
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    )
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
      {wishes.map((w, i) => (
        <WishCard key={w.id} wish={w} index={i} />
      ))}
    </div>
  )
}