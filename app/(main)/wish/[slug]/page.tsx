"use client"
import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { DonateModal } from "@/components/wishes/donate-modal"
import { formatDate } from "@/lib/utils/format"

type WishDetail = {
  id: string
  slug: string
  title: string
  description: string
  goalAmount: string
  raisedAmount: string
  deadline: string | null
  isUrgent: boolean
  status: string
  createdAt: string
  userId: string
  vaultId: string | null
  imageUrl: string | null
  updatedAt: string
  user: { name: string | null; username: string | null; image: string | null }
  donations: { id: string; amount: string; message: string | null; donorWallet: string | null; createdAt: string }[]
  _count: { donations: number }
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

function daysLeft(deadline: string | null) {
  if (!deadline) return null
  return Math.max(0, Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000))
}

export default function WishPage() {
  const params = useParams()
  const slug = params.slug as string
  const [wish, setWish] = useState<WishDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [donateOpen, setDonateOpen] = useState(false)

  const load = useCallback(async () => {
    if (!slug) return
    try {
      const r = await fetch(`/api/wishes/${slug}`)
      const d = await r.json()
      setWish(d.wish ?? null)
    } catch (error) {
      console.error("Failed to load wish:", error)
    }
  }, [slug])

  useEffect(() => {
    load().finally(() => setLoading(false))
  }, [load])

  if (loading) return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 28px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{
            height: i === 0 ? 48 : i === 1 ? 120 : 64,
            borderRadius: 8,
            background: "rgba(26,20,16,0.04)",
            animation: "pulse 1.5s ease-in-out infinite",
          }} />
        ))}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  )

  if (!wish) return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "96px 28px", textAlign: "center" }}>
      <p style={{
        fontFamily: "var(--font-mono), monospace",
        fontSize: 11, letterSpacing: "0.16em",
        textTransform: "uppercase", color: "rgba(26,20,16,0.25)",
      }}>
        Wish not found
      </p>
      <Link href="/feed" style={{
        display: "inline-block", marginTop: 16,
        fontFamily: "var(--font-mono), monospace",
        fontSize: 11, color: "#F5A623", textDecoration: "none",
      }}>
        ← Back to feed
      </Link>
    </div>
  )

  const progress = pct(wish.raisedAmount, wish.goalAmount)
  const days = daysLeft(wish.deadline)
  const remaining = Math.max(0, Number(wish.goalAmount) - Number(wish.raisedAmount))
  const almostFunded = progress >= 75

  return (
    <div style={{ background: "#FBF7F2", minHeight: "100vh" }}>
      {/* Hero header */}
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        borderBottom: "0.5px solid rgba(26,20,16,0.08)",
        padding: "40px 28px 36px",
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {/* Breadcrumb */}
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            fontFamily: "var(--font-mono), monospace",
            fontSize: 10, letterSpacing: "0.12em",
            textTransform: "uppercase", marginBottom: 24,
            color: "rgba(26,20,16,0.3)",
          }}>
            <Link href="/feed" style={{ color: "#E07B39", textDecoration: "none" }}>Feed</Link>
            <span>/</span>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 260 }}>
              {wish.title.slice(0, 50)}{wish.title.length > 50 ? "…" : ""}
            </span>
          </div>

          {/* Badges */}
          <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
            {wish.isUrgent && (
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 9, fontWeight: 500, letterSpacing: "0.12em",
                textTransform: "uppercase", padding: "3px 10px", borderRadius: 4,
                background: "rgba(232,113,42,0.12)", color: "#E8712A",
                border: "0.5px solid rgba(232,113,42,0.3)",
              }}>Urgent</span>
            )}
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 9, fontWeight: 500, letterSpacing: "0.12em",
              textTransform: "uppercase", padding: "3px 10px", borderRadius: 4,
              background: "rgba(245,166,35,0.1)", color: "#B8880F",
              border: "0.5px solid rgba(245,166,35,0.25)",
            }}>{wish.status}</span>
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(36px, 6vw, 54px)",
            fontWeight: 400, lineHeight: 1.1,
            color: "#1A1410", letterSpacing: "-0.01em",
            marginBottom: 16,
          }}>
            {wish.title}
          </h1>

          {/* Author row */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {wish.user.image ? (
              <Image
                src={wish.user.image} alt=""
                width={28} height={28}
                style={{ borderRadius: "50%", objectFit: "cover" }}
              />
            ) : (
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: "rgba(245,166,35,0.15)",
                border: "0.5px solid rgba(245,166,35,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-cormorant), serif",
                fontSize: 13, fontWeight: 500, color: "#F5A623",
              }}>
                {wish.user.name?.[0]?.toUpperCase() ?? "?"}
              </div>
            )}
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11, color: "rgba(26,20,16,0.45)", letterSpacing: "0.02em",
            }}>
              {wish.user.name ?? "Anonymous"} · {formatDate(wish.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "36px 28px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>

          {/* Funding card */}
          <div style={{
            background: "#fff",
            border: "0.5px solid rgba(26,20,16,0.08)",
            borderRadius: 14,
            padding: 24,
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Accent bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: almostFunded
                ? "#1F7A3A"
                : "linear-gradient(90deg, #F5A623, #E8712A)",
              borderRadius: "14px 14px 0 0",
            }} />

            {/* Amounts */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <div>
                <span style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em",
                  color: almostFunded ? "#1F7A3A" : "#F5A623",
                }}>
                  ${Number(wish.raisedAmount).toLocaleString()}
                </span>
                <span style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 10, marginLeft: 6,
                  color: "rgba(26,20,16,0.35)", letterSpacing: "0.08em",
                }}>USDC</span>
              </div>
              <span style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11, color: "rgba(26,20,16,0.35)", letterSpacing: "0.02em",
              }}>
                of ${Number(wish.goalAmount).toLocaleString()} goal
              </span>
            </div>

            {/* Segmented progress bar */}
            <div style={{ display: "flex", gap: 2, height: 4, marginBottom: 12 }}>
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} style={{
                  flex: 1, borderRadius: 2,
                  background: (i / 30) * 100 < progress
                    ? (almostFunded ? "#1F7A3A" : "#F5A623")
                    : "rgba(26,20,16,0.07)",
                  transition: "background 0.3s ease",
                }} />
              ))}
            </div>

            {/* Meta row */}
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: 20,
              fontFamily: "var(--font-mono), monospace",
              fontSize: 10, color: "rgba(26,20,16,0.35)", letterSpacing: "0.04em",
            }}>
              <span>{progress}% funded · {wish._count?.donations ?? 0} donors</span>
              {days !== null && (
                <span style={{ color: days <= 3 ? "#E8712A" : "rgba(26,20,16,0.35)" }}>
                  {days === 0 ? "Ends today" : `${days}d left`}
                </span>
              )}
            </div>

            {/* CTA button */}
            <button
              onClick={() => setDonateOpen(true)}
              style={{
                width: "100%", padding: "16px 24px",
                background: "linear-gradient(135deg, #F5A623, #E8712A)",
                border: "none", borderRadius: 10, cursor: "pointer",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11, fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: "#1A1410",
                transition: "filter 0.15s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.filter = "brightness(1.06)")}
              onMouseLeave={e => (e.currentTarget.style.filter = "brightness(1)")}
            >
              Fulfill this wish — ${remaining.toLocaleString()} USDC needed
            </button>
          </div>

          {/* Story */}
          <div style={{
            background: "#fff",
            border: "0.5px solid rgba(26,20,16,0.08)",
            borderRadius: 14,
            padding: 24,
          }}>
            <div style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 9, fontWeight: 500,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "rgba(26,20,16,0.3)", marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F5A623", display: "inline-block" }} />
              The Story
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {wish.description.split("\n\n").filter(Boolean).map((para, i) => (
                <p key={i} style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: 19, fontWeight: 400, lineHeight: 1.65,
                  color: "rgba(26,20,16,0.75)",
                  margin: 0,
                }}>
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Donors */}
          <div style={{
            background: "#fff",
            border: "0.5px solid rgba(26,20,16,0.08)",
            borderRadius: 14,
            padding: 24,
          }}>
            <div style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 9, fontWeight: 500,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "rgba(26,20,16,0.3)", marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F5A623", display: "inline-block" }} />
              Donors ({wish._count?.donations ?? 0})
            </div>

            {wish.donations.length === 0 ? (
              <div style={{ padding: "32px 0", textAlign: "center" }}>
                <p style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 11, color: "rgba(26,20,16,0.25)", letterSpacing: "0.04em",
                }}>
                  No donations yet. Be the first.
                </p>
                <button
                  onClick={() => setDonateOpen(true)}
                  style={{
                    marginTop: 14,
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 10, fontWeight: 600,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                    color: "#F5A623", background: "none",
                    border: "0.5px solid rgba(245,166,35,0.3)",
                    padding: "8px 18px", borderRadius: 6, cursor: "pointer",
                  }}>
                  Fulfill this wish →
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {wish.donations.map((d, i) => (
                  <div key={d.id} style={{
                    display: "flex", alignItems: "flex-start", gap: 14,
                    padding: "14px 0",
                    borderBottom: i < wish.donations.length - 1
                      ? "0.5px solid rgba(26,20,16,0.06)"
                      : "none",
                  }}>
                    {/* Icon */}
                    <div style={{
                      width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                      background: "rgba(245,166,35,0.08)",
                      border: "0.5px solid rgba(245,166,35,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 14, color: "#F5A623",
                    }}>
                      ✦
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <span style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: 11, color: "rgba(26,20,16,0.5)",
                          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        }}>
                          {d.donorWallet
                            ? `${d.donorWallet.slice(0, 6)}…${d.donorWallet.slice(-4)}`
                            : "Anonymous"}
                        </span>
                        <span style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: 13, fontWeight: 500, flexShrink: 0,
                          color: "#F5A623", letterSpacing: "-0.01em",
                        }}>
                          ${Number(d.amount).toLocaleString()} <span style={{ fontSize: 9, color: "rgba(26,20,16,0.3)" }}>USDC</span>
                        </span>
                      </div>
                      {d.message && (
                        <p style={{
                          fontFamily: "var(--font-cormorant), serif",
                          fontSize: 15, fontWeight: 400, lineHeight: 1.5,
                          color: "rgba(26,20,16,0.5)", margin: "6px 0 0",
                          fontStyle: "italic",
                        }}>
                          "{d.message}"
                        </p>
                      )}
                      <p style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: 9, color: "rgba(26,20,16,0.25)",
                        letterSpacing: "0.04em", marginTop: 4,
                      }}>
                        {formatDate(d.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {donateOpen && (
        <DonateModal
          wish={wish}
          onClose={() => setDonateOpen(false)}
          onSuccess={() => load()}
        />
      )}
    </div>
  )
}