import Link from "next/link"
import Image from "next/image"

const FOOTER_LINKS = [
  { href: "/about",   label: "About" },
  { href: "/faq",     label: "FAQ" },
  { href: "/legal.html",   label: "Privacy Policy" },
  { href: "/terms",   label: "Terms & Conditions" },
]

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(26,20,16,0.08)",
      background: "#FBF7F2",
      padding: "40px 28px",
    }}>
      <style>{`
        .footer-link { font-size: 13px; color: rgba(26,20,16,0.45); text-decoration: none; transition: color 0.15s; }
        .footer-link:hover { color: #1A1410; }
        .footer-img { opacity: 0.5; transition: opacity 0.15s; }
        .footer-img:hover { opacity: 1; }
      `}</style>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>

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

          <div style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="footer-link">
                {label}
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            {/* AngelVow's Arcapush listing. The badge is an SVG drawn by arcapush.com; the image loads with no
                referrer, and the link keeps its referrer so Arcapush can count the visits AngelVow sends. */}
            <a href="https://arcapush.com/startup/infrastructure/angelvow-wish-give-fulfill" target="_blank" rel="noopener" style={{ display: "block", lineHeight: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a remote SVG badge; next/image would only pass it through */}
              <img
                src="https://arcapush.com/badge/product/angelvow-wish-give-fulfill"
                alt="AngelVow on Arcapush"
                height={28}
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ display: "block", height: 28, width: "auto" }}
              />
            </a>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: 11, color: "rgba(26,20,16,0.25)" }}>Powered by</span>
              <Image src="/base-logo.png" alt="Base" width={18} height={18} className="footer-img" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: 11, color: "rgba(26,20,16,0.25)" }}>Built by</span>
              <Link href="https://blindspotlab.xyz" target="_blank" rel="noopener noreferrer">
                <Image
                  src="https://blindspotlab.xyz/logo.png"
                  alt="BlindspotLab" width={18} height={18}
                  className="footer-img"
                  style={{ borderRadius: "50%" }}
                />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
