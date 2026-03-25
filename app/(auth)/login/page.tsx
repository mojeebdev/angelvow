import { ConnectWallet } from "@/components/wallet/connect-wallet"
import { GoogleSignIn } from "@/components/auth/google-sign-in"

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Logo mark */}
      <div className="text-center flex flex-col items-center gap-4">
        <svg width="48" height="48" viewBox="0 0 200 200" fill="none">
          <polygon points="100,18 149,46 149,102 100,130 51,102 51,46" stroke="#F5A623" strokeWidth="8"/>
          <polygon points="100,42 121,54 121,78 100,90 79,78 79,54" stroke="#F5A623" strokeWidth="4" opacity="0.5"/>
          <path d="M51,74 Q20,52 10,72 Q22,88 49,84" stroke="#F5A623" strokeWidth="6" strokeLinecap="round"/>
          <path d="M149,74 Q180,52 190,72 Q178,88 151,84" stroke="#F5A623" strokeWidth="6" strokeLinecap="round"/>
          <circle cx="100" cy="66" r="8" fill="#F5A623"/>
        </svg>
        <div>
          <h1 className="font-light tracking-widest text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5A623", letterSpacing: "0.15em" }}>
            AngelVow
          </h1>
          <p className="font-mono text-[10px] tracking-widest uppercase mt-2" style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.2em" }}>
            Wish · Give · Fulfill
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px" style={{ background: "rgba(245,166,35,0.1)" }} />

      <div className="flex flex-col gap-3">
        <GoogleSignIn />
        <div className="flex items-center gap-4 my-1">
          <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.2)" }}>or</span>
          <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
        </div>
        <ConnectWallet />
      </div>

      <p className="font-mono text-[10px] text-center tracking-wide" style={{ color: "rgba(255,255,255,0.2)" }}>
        By continuing you agree to our{" "}
        <a href="/terms" style={{ color: "rgba(245,166,35,0.5)", textDecoration: "underline" }}>terms of service</a>.
      </p>
    </div>
  )
}
