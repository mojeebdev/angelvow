import Link from "next/link"
import Image from "next/image"

const FOOTER_LINKS = [
  { href: "/about",   label: "About" },
  { href: "/legal",   label: "Privacy Policy" },
  { href: "/terms",   label: "Terms & Conditions" },
]

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(26,20,16,0.08)",
      background: "#FBF7F2",
      padding: "40px 28px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>

          {/* Brand */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <Link href="/feed" style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: 18, fontWeight: 500, color: "#1A1410", textDecoration: "none",
            }}>
              Angel<span style={{ color: "#E07B39" }}>Vow</span>
            </Link>
            <p style={{ fontSize: 11, color: "rgba(26,20,16,0.3)", letterSpacing: "0.02em" }}>
              © {new Date().getFullYear()} BlindspotLab. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} style={{
                fontSize: 13, color: "rgba(26,20,16,0.45)", textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#1A1410")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(26,20,16,0.45)")}>
                {label}
              </Link>
            ))}
          </div>

          {/* Powered by */}
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: 11, color: "rgba(26,20,16,0.25)" }}>Powered by</span>
              <Image src="/base-logo.png" alt="Base" width={18} height={18} style={{ opacity: 0.5 }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: 11, color: "rgba(26,20,16,0.25)" }}>Built by</span>
              <Link href="https://blindspotlab.xyz" target="_blank" rel="noopener noreferrer">
                <Image
                  src="https://blindspotlab.xyz/logo.png"
                  alt="BlindspotLab" width={18} height={18}
                  style={{ opacity: 0.5, borderRadius: "50%", transition: "opacity 0.15s" }}
                />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
