"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { useAccount } from "wagmi"
import { formatAddress } from "@/lib/utils/format"
import Image from "next/image"
import { useState, useEffect } from "react"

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
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  return (
    <>
      <style>{`
        .nav-link-desktop { display: flex; }
        .nav-link-pill {
          padding: 6px 16px; font-size: 13px; text-decoration: none;
          border-radius: 100px; transition: all 0.15s;
        }
        .nav-link-pill:hover { background: rgba(26,20,16,0.05); }
        .hamburger-btn {
          display: none;
          align-items: center; justify-content: center;
          width: 38px; height: 38px;
          border: 1px solid rgba(26,20,16,0.12);
          border-radius: 10px;
          background: transparent; cursor: pointer;
          transition: background 0.15s;
        }
        .hamburger-btn:hover { background: rgba(26,20,16,0.04); }
        .mobile-overlay {
          position: fixed; inset: 60px 0 0 0; z-index: 40;
          background: rgba(251,247,242,0.98);
          backdrop-filter: blur(12px);
          display: flex; flex-direction: column;
          padding: 24px 24px 40px;
          border-top: 1px solid rgba(26,20,16,0.08);
          overflow-y: auto;
          animation: slideDown 0.2s ease both;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .mobile-nav-link {
          display: flex; align-items: center;
          padding: 14px 4px;
          font-size: 18px; font-weight: 400;
          font-family: var(--font-playfair), serif;
          color: #1A1410; text-decoration: none;
          border-bottom: 1px solid rgba(26,20,16,0.06);
          transition: color 0.15s;
        }
        .mobile-nav-link:hover { color: #E07B39; }
        .mobile-nav-link.active { color: #E07B39; font-weight: 500; }
        @media (max-width: 640px) {
          .nav-link-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
          .desktop-make-wish { display: none !important; }
          .desktop-user-menu { display: none !important; }
        }
      `}</style>

      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(251,247,242,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(26,20,16,0.08)",
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          padding: "0 28px", height: 60,
          display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 24,
        }}>

          {/* Logo */}
          <Link href="/feed" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
            <svg width="26" height="26" viewBox="0 0 200 200" fill="none">
              <polygon points="100,18 149,46 149,102 100,130 51,102 51,46" stroke="#E07B39" strokeWidth="10" fill="none"/>
              <polygon points="100,46 121,58 121,82 100,94 79,82 79,58" stroke="#E07B39" strokeWidth="5" fill="none" opacity="0.45"/>
              <circle cx="100" cy="70" r="9" fill="#E07B39"/>
            </svg>
            <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: 19, fontWeight: 500, color: "#1A1410" }}>
              Angel<span style={{ color: "#E07B39" }}>Vow</span>
            </span>
          </Link>

          {/* Desktop center nav */}
          <div className="nav-link-desktop" style={{ alignItems: "center", gap: 2 }}>
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || (link.href !== "/feed" && pathname.startsWith(link.href))
              return (
                <Link key={link.href} href={link.href} className="nav-link-pill" style={{
                  fontWeight: active ? 600 : 400,
                  color: active ? "#E07B39" : "rgba(26,20,16,0.5)",
                  background: active ? "rgba(224,123,57,0.1)" : "transparent",
                }}>
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Desktop right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
            {user || isConnected ? (
              <>
                <Link href="/wish/create" className="btn-primary desktop-make-wish" style={{ padding: "8px 18px", fontSize: 12 }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                  Make a Wish
                </Link>

                {/* Desktop user dropdown */}
                <div style={{ position: "relative" }} className="desktop-user-menu group">
                  <button style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "7px 14px",
                    border: "1px solid rgba(26,20,16,0.12)",
                    borderRadius: 100, background: "transparent",
                    cursor: "pointer", fontSize: 13, color: "rgba(26,20,16,0.6)",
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
                      <Link
                        href={`/profile/${(user as any).username ?? user.name?.toLowerCase().replace(/\s+/g, "-") ?? "me"}`}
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

                {/* Mobile hamburger */}
                <button className="hamburger-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
                  {menuOpen ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 3l10 10M13 3L3 13" stroke="#1A1410" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4h12M2 8h12M2 12h12" stroke="#1A1410" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  )}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-primary desktop-make-wish" style={{ padding: "9px 22px" }}>
                  Sign in
                </Link>
                {/* Mobile hamburger for logged-out */}
                <button className="hamburger-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
                  {menuOpen ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 3l10 10M13 3L3 13" stroke="#1A1410" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4h12M2 8h12M2 12h12" stroke="#1A1410" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>

        </div>
      </nav>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="mobile-overlay">

          {/* Nav links */}
          <nav style={{ marginBottom: 24 }}>
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || (link.href !== "/feed" && pathname.startsWith(link.href))
              return (
                <Link key={link.href} href={link.href} className={`mobile-nav-link${active ? " active" : ""}`}>
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* CTA */}
          {user || isConnected ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="/wish/create" className="btn-primary" style={{ justifyContent: "center", padding: "14px 20px", fontSize: 14 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M6.5 1v11M1 6.5h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Make a Wish
              </Link>

              {user && (
                <Link
                  href={`/profile/${(user as any).username ?? user.name?.toLowerCase().replace(/\s+/g, "-") ?? "me"}`}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "12px 16px",
                    background: "rgba(26,20,16,0.04)",
                    borderRadius: 12, textDecoration: "none",
                  }}>
                  {user?.image ? (
                    <Image src={user.image} alt="" width={32} height={32} style={{ borderRadius: "50%" }} />
                  ) : (
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%",
                      background: "rgba(224,123,57,0.15)", color: "#E07B39",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, fontWeight: 700,
                    }}>
                      {displayName?.[0]?.toUpperCase() ?? "?"}
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1410" }}>{displayName}</div>
                    <div style={{ fontSize: 11, color: "rgba(26,20,16,0.4)" }}>View profile</div>
                  </div>
                </Link>
              )}

              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                style={{
                  padding: "12px 16px", borderRadius: 12,
                  border: "1px solid rgba(196,78,26,0.2)",
                  background: "transparent", fontSize: 14,
                  color: "#C44E1A", cursor: "pointer",
                  fontWeight: 500,
                }}>
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary" style={{ justifyContent: "center", padding: "14px 20px", fontSize: 14 }}>
              Sign in
            </Link>
          )}

          {/* Footer links in mobile menu */}
          <div style={{
            marginTop: "auto", paddingTop: 32,
            display: "flex", gap: 20, flexWrap: "wrap",
          }}>
            {[
              { href: "/legal",  label: "Privacy" },
              { href: "/terms",  label: "Terms" },
            ].map(({ href, label }) => (
              <Link key={href} href={href} style={{ fontSize: 12, color: "rgba(26,20,16,0.35)", textDecoration: "none" }}>
                {label}
              </Link>
            ))}
          </div>

        </div>
      )}
    </>
  )
}
