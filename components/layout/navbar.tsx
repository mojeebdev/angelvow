"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { useAccount } from "wagmi"
import { formatAddress } from "@/lib/utils/format"
import Image from "next/image"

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
    <nav className="sticky top-0 z-50" style={{
      background: "rgba(13,17,23,0.92)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(245,166,35,0.08)",
    }}>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-8">
        <Link href="/feed" className="shrink-0 flex items-center gap-2.5 group">
          <svg width="22" height="22" viewBox="0 0 200 200" fill="none">
            <polygon points="100,18 149,46 149,102 100,130 51,102 51,46" stroke="#F5A623" strokeWidth="8"/>
            <polygon points="100,42 121,54 121,78 100,90 79,78 79,54" stroke="#F5A623" strokeWidth="4" opacity="0.5"/>
            <path d="M51,74 Q20,52 10,72 Q22,88 49,84" stroke="#F5A623" strokeWidth="6" strokeLinecap="round"/>
            <path d="M149,74 Q180,52 190,72 Q178,88 151,84" stroke="#F5A623" strokeWidth="6" strokeLinecap="round"/>
            <circle cx="100" cy="66" r="8" fill="#F5A623"/>
          </svg>
          <span className="text-lg font-light tracking-widest" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5A623", letterSpacing: "0.12em" }}>
            AngelVow
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}
              className="px-4 py-1.5 text-xs font-mono tracking-widest uppercase transition-all"
              style={{
                color: pathname === link.href ? "#F5A623" : "rgba(255,255,255,0.35)",
                borderBottom: pathname === link.href ? "1px solid #F5A623" : "1px solid transparent",
                letterSpacing: "0.1em",
              }}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {user || isConnected ? (
            <>
              <Link href="/wish/create"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono tracking-widest uppercase transition-all hover:brightness-110"
                style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 600, letterSpacing: "0.08em" }}>
                + Wish
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-1.5 transition-colors"
                  style={{ border: "1px solid rgba(245,166,35,0.15)", background: "rgba(245,166,35,0.04)" }}>
                  {user?.image ? (
                    <Image src={user.image} alt="" width={18} height={18} className="rounded-full" />
                  ) : (
                    <div className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono"
                      style={{ background: "rgba(245,166,35,0.2)", color: "#F5A623" }}>
                      {displayName?.[0]?.toUpperCase() ?? "?"}
                    </div>
                  )}
                  <span className="text-xs font-mono hidden sm:block" style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.05em" }}>
                    {displayName}
                  </span>
                  <span style={{ color: "rgba(245,166,35,0.4)", fontSize: 10 }}>▾</span>
                </button>
                <div className="absolute right-0 top-full mt-1 w-44 opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all"
                  style={{ background: "#0D1117", border: "1px solid rgba(245,166,35,0.12)", boxShadow: "0 12px 40px rgba(0,0,0,0.6)" }}>
                  {user && (
                    <Link href={`/profile/${(user as any).username ?? user.name?.toLowerCase().replace(/\s+/g, "-") ?? "me"}`}
                      className="block px-4 py-3 text-xs font-mono tracking-wide transition-colors hover:bg-white/5"
                      style={{ color: "rgba(255,255,255,0.5)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      Profile
                    </Link>
                  )}
                  <button onClick={() => signOut({ callbackUrl: "/login" })}
                    className="w-full text-left px-4 py-3 text-xs font-mono tracking-wide transition-colors hover:bg-white/5"
                    style={{ color: "rgba(232,113,42,0.7)" }}>
                    Sign out
                  </button>
                </div>
              </div>
            </>
          ) : (
            <Link href="/login"
              className="px-5 py-1.5 text-xs font-mono tracking-widest uppercase transition-all hover:brightness-110"
              style={{ background: "linear-gradient(135deg, #F5A623, #E8712A)", color: "#0D1117", fontWeight: 600 }}>
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
