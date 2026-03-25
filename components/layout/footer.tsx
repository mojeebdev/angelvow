import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(245,166,35,0.08)", background: "rgba(13,17,23,0.95)" }}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">

          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <Link href="https://blindspotlab.xyz" target="_blank"
              className="font-semibold text-lg transition-opacity hover:opacity-80"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5A623" }}>
              AngelVow
            </Link>
            <p className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>
              © {new Date().getFullYear()} BlindspotLab. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {[
              { href: "/legal", label: "Legal" },
              { href: "/terms", label: "Terms" },
              { href: "/about", label: "About" },
            ].map(({ href, label }) => (
              <Link key={href} href={href}
                className="font-mono text-xs transition-colors hover:opacity-80"
                style={{ color: "rgba(255,255,255,0.35)" }}>
                {label}
              </Link>
            ))}
          </div>

          {/* Powered by */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>Powered by</span>
              <Image
                src="/base-logo.png"
                alt="Base"
                width={20}
                height={20}
                className="opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>Built by</span>
              <Link href="https://blindspotlab.xyz" target="_blank" rel="noopener noreferrer">
                <Image
                  src="https://blindspotlab.xyz/logo.png"
                  alt="BlindspotLab"
                  width={20}
                  height={20}
                  className="opacity-60 hover:opacity-100 transition-opacity rounded-full"
                />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
