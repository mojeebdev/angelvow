"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { useAccount } from "wagmi"
import { formatAddress } from "@/lib/utils/format"

const NAV_LINKS = [
  { href: "/feed", label: "Feed" },
  { href: "/vaults", label: "Vaults" },
]

export function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { address, isConnected } = useAccount()

  const user = session?.user
  const shortWallet = isConnected && address ? formatAddress(address) : null
  const displayName = user?.name?.split(" ")[0] ?? shortWallet ?? null

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        background: "rgba(13,17,23,0.85)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(245,166,35,0.1)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/feed"
          className="font-semibold text-xl shrink-0"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5A623" }}
        >
          AngelVow
        </Link>

        {/* Nav links */}
        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-colors"
              style={{
                color: pathname === link.href ? "#F5A623" : "rgba(255,255,255,0.45)",
                background: pathname === link.href ? "rgba(245,166,35,0.08)" : "transparent",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 ml-auto">
          {user || isConnected ? (
            <>
              <Link
                href="/wish/create"
                className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all hover:brightness-110"
                style={{
                  background: "linear-gradient(135deg, #F5A623, #E8712A)",
                  color: "#0D1117",
                  fontWeight: 600,
                }}
              >
                + Wish
              </Link>

              {/* Avatar / identity */}
              <div className="relative group">
                <button
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-colors"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(245,166,35,0.12)" }}
                >
                  {user?.image ? (
                    <img src={user.image} alt="" className="w-5 h-5 rounded-full" />
                  ) : (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono"
                      style={{ background: "rgba(245,166,35,0.2)", color: "#F5A623" }}
                    >
                      {displayName?.[0]?.toUpperCase() ?? "?"}
                    </div>
                  )}
                  <span className="text-xs font-mono hidden sm:block" style={{ color: "rgba(255,255,255,0.6)" }}>
                    {displayName}
                  </span>
                </button>

                {/* Dropdown */}
                <div
                  className="absolute right-0 top-full mt-2 w-44 rounded-xl overflow-hidden opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all"
                  style={{
                    background: "#111827",
                    border: "1px solid rgba(245,166,35,0.12)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                  }}
                >
                  {user && (
                    <Link
                      href={`/profile/${user.name?.toLowerCase().replace(/\s+/g, "-") ?? "me"}`}
                      className="block px-4 py-2.5 text-xs font-mono transition-colors hover:bg-white/5"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      Profile
                    </Link>
                  )}
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="w-full text-left block px-4 py-2.5 text-xs font-mono transition-colors hover:bg-white/5"
                    style={{ color: "rgba(232,113,42,0.8)" }}
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </>
          ) : (
            <Link
              href="/login"
              className="px-4 py-1.5 rounded-lg text-xs font-mono tracking-wide transition-all hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #F5A623, #E8712A)",
                color: "#0D1117",
                fontWeight: 600,
              }}
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}