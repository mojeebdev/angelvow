"use client"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { formatDate } from "@/lib/utils/format"

type Profile = {
  id: string
  name: string | null
  username: string | null
  image: string | null
  walletAddress: string | null
  createdAt: string
  wishes: { id: string; title: string; goalAmount: string; raisedAmount: string; status: string; isUrgent: boolean; createdAt: string }[]
  donations: { id: string; amount: string; createdAt: string; wish: { id: string; title: string } }[]
  vaults: { id: string; name: string; _count: { members: number } }[]
}

function pct(raised: string, goal: string) {
  return Math.min(Math.round((Number(raised) / Number(goal)) * 100), 100)
}

export default function ProfilePage() {
  const params = useParams()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/users?username=${params.username}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setProfile(data.user)
        else setNotFound(true)
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [params.username])

  if (loading) return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 28px" }}>
      {[...Array(4)].map((_, i) => (
        <div key={i} style={{ height: 64, borderRadius: 12, background: "rgba(26,20,16,0.05)", marginBottom: 12, animation: "pulse 1.5s ease-in-out infinite" }} />
      ))}
    </div>
  )

  if (notFound || !profile) return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "100px 28px", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 24, fontWeight: 400, color: "rgba(26,20,16,0.3)", marginBottom: 10 }}>
        User not found
      </p>
      <Link href="/feed" style={{ fontSize: 13, color: "#E07B39", textDecoration: "none" }}>← Back to Feed</Link>
    </div>
  )

  const totalRaised = profile.wishes.reduce((acc, w) => acc + Number(w.raisedAmount), 0)
  const totalDonated = profile.donations.reduce((acc, d) => acc + Number(d.amount), 0)

  return (
    <div>
      {/* Hero / Identity */}
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        padding: "52px 28px 44px",
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {profile.image ? (
              <Image src={profile.image} alt="" width={72} height={72}
                style={{ borderRadius: "50%", border: "3px solid rgba(224,123,57,0.2)", flexShrink: 0 }} />
            ) : (
              <div style={{
                width: 72, height: 72, borderRadius: "50%", flexShrink: 0,
                background: "rgba(224,123,57,0.15)", color: "#E07B39",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-playfair), serif", fontSize: 28, fontWeight: 400,
                border: "3px solid rgba(224,123,57,0.2)",
              }}>
                {(profile.name ?? "?")[0]}
              </div>
            )}
            <div>
              <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 400, color: "#1A1410", lineHeight: 1.1 }}>
                {profile.name ?? "Anonymous"}
              </h1>
              {profile.username && (
                <p style={{ fontSize: 13, color: "#E07B39", marginTop: 4, fontWeight: 500 }}>@{profile.username}</p>
              )}
              {profile.walletAddress && (
                <p style={{ fontSize: 11, color: "rgba(26,20,16,0.35)", marginTop: 4, fontFamily: "monospace" }}>
                  {profile.walletAddress.slice(0, 10)}...{profile.walletAddress.slice(-6)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 28px 80px" }}>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          background: "#fff", border: "1px solid rgba(26,20,16,0.07)",
          borderRadius: 14, overflow: "hidden", marginBottom: 36,
          boxShadow: "0 1px 3px rgba(26,20,16,0.05)",
        }}>
          {[
            { label: "Wishes", value: profile.wishes.length },
            { label: "Raised", value: `$${totalRaised.toLocaleString()}` },
            { label: "Donated", value: `$${totalDonated.toLocaleString()}` },
          ].map(({ label, value }, i) => (
            <div key={label} style={{
              padding: "20px 16px", textAlign: "center",
              borderRight: i < 2 ? "1px solid rgba(26,20,16,0.07)" : "none",
            }}>
              <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 22, fontWeight: 400, color: "#E07B39" }}>{value}</p>
              <p style={{ fontSize: 11, color: "rgba(26,20,16,0.4)", marginTop: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Wishes */}
        {profile.wishes.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 20, fontWeight: 400, color: "#1A1410",
              marginBottom: 14, paddingBottom: 12,
              borderBottom: "1px solid rgba(26,20,16,0.08)",
            }}>
              Wishes
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {profile.wishes.map((w) => (
                <Link key={w.id} href={`/wish/${w.id}`} style={{
                  display: "block", padding: "16px 18px",
                  background: "#fff", borderRadius: 12, textDecoration: "none",
                  border: "1px solid rgba(26,20,16,0.07)",
                  transition: "box-shadow 0.15s",
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
                    <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: 15, fontWeight: 400, color: "#1A1410" }}>
                      {w.title}
                    </span>
                    {w.isUrgent && (
                      <span className="badge badge-urgent" style={{ flexShrink: 0 }}>Urgent</span>
                    )}
                  </div>
                  <div className="progress-track" style={{ marginBottom: 6 }}>
                    <div className="progress-fill" style={{ width: `${pct(w.raisedAmount, w.goalAmount)}%` }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(26,20,16,0.4)" }}>
                    <span>${Number(w.raisedAmount).toLocaleString()} raised</span>
                    <span>{pct(w.raisedAmount, w.goalAmount)}%</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Donations */}
        {profile.donations.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 20, fontWeight: 400, color: "#1A1410",
              marginBottom: 14, paddingBottom: 12,
              borderBottom: "1px solid rgba(26,20,16,0.08)",
            }}>
              Donations Made
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {profile.donations.map((d) => (
                <Link key={d.id} href={`/wish/${d.wish.id}`} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 18px", background: "#fff", borderRadius: 12,
                  textDecoration: "none", border: "1px solid rgba(26,20,16,0.07)",
                }}>
                  <div>
                    <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 14, color: "#1A1410", marginBottom: 3 }}>{d.wish.title}</p>
                    <p style={{ fontSize: 11, color: "rgba(26,20,16,0.4)" }}>{formatDate(d.createdAt)}</p>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#27AE60", flexShrink: 0 }}>
                    +${Number(d.amount).toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Vaults */}
        {profile.vaults.length > 0 && (
          <section>
            <h2 style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 20, fontWeight: 400, color: "#1A1410",
              marginBottom: 14, paddingBottom: 12,
              borderBottom: "1px solid rgba(26,20,16,0.08)",
            }}>
              Vaults
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {profile.vaults.map((v) => (
                <Link key={v.id} href={`/vaults/${v.id}`} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 18px", background: "#fff", borderRadius: 12,
                  textDecoration: "none", border: "1px solid rgba(26,20,16,0.07)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 18, color: "rgba(224,123,57,0.5)" }}>⬡</span>
                    <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: 14, color: "#1A1410" }}>{v.name}</span>
                  </div>
                  <span style={{ fontSize: 11, color: "rgba(26,20,16,0.4)" }}>{v._count.members} members</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {profile.wishes.length === 0 && profile.donations.length === 0 && profile.vaults.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: 22, fontWeight: 400, color: "rgba(26,20,16,0.3)", marginBottom: 10 }}>
              No activity yet
            </p>
            <Link href="/wish/create" style={{ fontSize: 13, fontWeight: 600, color: "#E07B39", textDecoration: "none" }}>
              Make the first wish →
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
