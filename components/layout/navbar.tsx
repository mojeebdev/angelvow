"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { useAccount } from "wagmi"
import { formatAddress } from "@/lib/utils/format"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { ConnectWallet } from "@/components/wallet/connect-wallet"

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
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [walletPanelOpen, setWalletPanelOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setMenuOpen(false); setDropdownOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const profileUrl = user
    ? `/profile/${(user as any).username ?? (user as any).id ?? "me"}`
    : "/feed"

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
        .wallet-panel {
          position: fixed; inset: 60px 0 0 0; z-index: 45;
          background: rgba(251,247,242,0.98);
          backdrop-filter: blur(12px);
          display: flex; flex-direction: column;
          padding: 32px 24px;
          border-top: 1px solid rgba(26,20,16,0.08);
          animation: slideDown 0.2s ease both;
        }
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

          {/* Desktop right */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
            {user || isConnected ? (
              <>
                <Link href="/wish/create" className="btn-primary desktop-make-wish" style={{ padding: "8px 18px", fontSize: 12 }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                  Make a Wish
                </Link>

                {/* Connect Wallet button */}
                {user && (
                  <button
                    className="desktop-user-menu"
                    onClick={() => setWalletPanelOpen(o => !o)}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      padding: "7px 14px",
                      border: "1px solid rgba(224,123,57,0.25)",
                      borderRadius: 100,
                      background: isConnected ? "rgba(224,123,57,0.08)" : "transparent",
                      cursor: "pointer", fontSize: 12,
                      color: isConnected ? "#E07B39" : "rgba(26,20,16,0.5)",
                    }}>
                    {/* Wallet icon — SVG only, no emoji */}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2"/>
                      <path d="M16 3H6a2 2 0 0 0-2 2v2"/>
                      <circle cx="17" cy="14" r="1" fill="currentColor" stroke="none"/>
                    </svg>
                    {isConnected && address
                      ? `${address.slice(0, 6)}...${address.slice(-4)}`
                      : "Connect Wallet"}
                  </button>
                )}

                {/* User dropdown */}
                <div ref={dropdownRef} style={{ position: "relative" }} className="desktop-user-menu">
                  <button
                    onClick={() => setDropdownOpen(o => !o)}
                    style={{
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
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
                      style={{ opacity: 0.4, transform: dropdownOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                      <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {dropdownOpen && (
                    <div style={{
                      position: "absolute", right: 0, top: "calc(100% + 6px)", width: 180,
                      background: "#fff", border: "1px solid rgba(26,20,16,0.08)",
                      borderRadius: 12, boxShadow: "0 8px 32px rgba(26,20,16,0.1)",
                      zIndex: 100, overflow: "hidden",
                    }}>
                      {user && (
                        <Link href={profileUrl} style={{
                          display: "block", padding: "12px 16px", fontSize: 13,
                          color: "rgba(26,20,16,0.6)", textDecoration: "none",
                          borderBottom: "1px solid rgba(26,20,16,0.06)",
                        }}>
                          Profile
                        </Link>
                      )}
                      <button onClick={() => signOut({ callbackUrl: "/login" })} style={{
                        width: "100%", textAlign: "left", padding: "12px 16px",
                        fontSize: 13, color: "#C44E1A", background: "none", border: "none", cursor: "pointer",
                      }}>
                        Sign out
                      </button>
                    </div>
                  )}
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

      {/* Wallet panel overlay */}
      {walletPanelOpen && (
        <div className="wallet-panel">
          <div style={{ maxWidth: 400, width: "100%", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: 22, fontWeight: 400, color: "#1A1410" }}>
                Wallet
              </h2>
              <button
                onClick={() => setWalletPanelOpen(false)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(26,20,16,0.4)", lineHeight: 1 }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <ConnectWallet />
          </div>
        </div>
      )}

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="mobile-overlay">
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

          {user || isConnected ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="/wish/create" className="btn-primary" style={{ justifyContent: "center", padding: "14px 20px", fontSize: 14 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M6.5 1v11M1 6.5h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                Make a Wish
              </Link>

              {/* Wallet section in mobile menu */}
              <div style={{ padding: "16px", background: "rgba(26,20,16,0.03)", borderRadius: 12 }}>
                <p style={{
                  fontSize: 11, fontWeight: 600, letterSpacing: "0.1em",
                  textTransform: "uppercase", color: "rgba(26,20,16,0.35)", marginBottom: 12,
                }}>
                  Wallet
                </p>
                <ConnectWallet />
              </div>

              {user && (
                <Link href={profileUrl} style={{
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
                  color: "#C44E1A", cursor: "pointer", fontWeight: 500,
                }}>
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary" style={{ justifyContent: "center", padding: "14px 20px", fontSize: 14 }}>
              Sign in
            </Link>
          )}

          <div style={{ marginTop: "auto", paddingTop: 32, display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[{ href: "/legal", label: "Privacy" }, { href: "/terms", label: "Terms" }].map(({ href, label }) => (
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