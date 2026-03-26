"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { useAccount } from "wagmi"
import { formatAddress } from "@/lib/utils/format"
import Image from "next/image"

const NAV_LINKS = [
  { href: "/feed",   label: "Feed" },
  { href: "/vaults", label: "Vaults" },
  { href: "/about",  label: "About" },
]

export function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { address, isConnected } = useAccount()
  const user = session?.user
  const shortWallet = isConnected && address ? formatAddress(address) : null
  const displayName = user?.name?.split(" ")[0] ?? shortWallet ?? null

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "rgba(251,247,242,0.92)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(26,20,16,0.08)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>

        {/* Logo */}
        <Link href="/feed" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
          <svg width="26" height="26" viewBox="0 0 200 200" fill="none">
            <polygon points="100,18 149,46 149,102 100,130 51,102 51,46" stroke="#E07B39" strokeWidth="10" fill="none"/>
            <polygon points="100,46 121,58 121,82 100,94 79,82 79,58" stroke="#E07B39" strokeWidth="5" fill="none" opacity="0.45"/>
            <circle cx="100" cy="70" r="9" fill="#E07B39"/>
          </svg>
          <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: 19, fontWeight: 500, color: "#1A1410", letterSpacing: "0.01em" }}>
            Angel<span style={{ color: "#E07B39" }}>Vow</span>
          </span>
        </Link>

        {/* Center nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || (link.href !== "/feed" && pathname.startsWith(link.href))
            return (
              <Link key={link.href} href={link.href} style={{
                padding: "6px 16px",
                fontSize: 13,
                fontWeight: active ? 600 : 400,
                color: active ? "#E07B39" : "rgba(26,20,16,0.5)",
                textDecoration: "none",
                borderRadius: 100,
                background: active ? "rgba(224,123,57,0.1)" : "transparent",
                transition: "all 0.15s",
              }}>
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
          {user || isConnected ? (
            <>
              <Link href="/wish/create" className="btn-primary" style={{ padding: "8px 18px", fontSize: 12 }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Make a Wish
              </Link>

              <div style={{ position: "relative" }} className="group">
                <button style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "7px 14px",
                  border: "1px solid rgba(26,20,16,0.12)",
                  borderRadius: 100,
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: 13,
                  color: "rgba(26,20,16,0.6)",
                }}>
                  {user?.image ? (
                    <Image src={user.image} alt="" width={20} height={20} style={{ borderRadius: "50%" }} />
                  ) : (
                    <div style={{
                      width: 20, height: 20, borderRadius: "50%",
                      background: "rgba(224,123,57,0.15)", color: "#E07B39",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 10, fontWeight: 700,
                    }}>
                      {displayName?.[0]?.toUpperCase() ?? "?"}
                    </div>
                  )}
                  <span style={{ fontSize: 13 }}>{displayName}</span>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ opacity: 0.4 }}>
                    <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <div style={{
                  position: "absolute", right: 0, top: "calc(100% + 6px)", width: 180,
                  background: "#fff", border: "1px solid rgba(26,20,16,0.08)",
                  borderRadius: 12, boxShadow: "0 8px 32px rgba(26,20,16,0.1)",
                  opacity: 0, pointerEvents: "none",
                }} className="group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all">
                  {user && (
                    <Link href={`/profile/${(user as any).username ?? user.name?.toLowerCase().replace(/\s+/g, "-") ?? "me"}`}
                      style={{ display: "block", padding: "12px 16px", fontSize: 13, color: "rgba(26,20,16,0.6)", textDecoration: "none", borderBottom: "1px solid rgba(26,20,16,0.06)" }}>
                      Profile
                    </Link>
                  )}
                  <button onClick={() => signOut({ callbackUrl: "/login" })}
                    style={{ width: "100%", textAlign: "left", padding: "12px 16px", fontSize: 13, color: "#C44E1A", background: "none", border: "none", cursor: "pointer" }}>
                    Sign out
                  </button>
                </div>
              </div>
            </>
          ) : (
            <Link href="/login" className="btn-primary" style={{ padding: "9px 22px" }}>
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
