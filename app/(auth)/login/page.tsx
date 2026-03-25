import { ConnectWallet } from "@/components/wallet/connect-wallet"
import { GoogleSignIn } from "@/components/auth/google-sign-in"

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="font-cormorant text-5xl font-light text-gold tracking-wide">
          AngelVow
        </h1>
        <p className="font-mono text-xs text-muted mt-3 tracking-widest uppercase">
          Wish · Give · Fulfill
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-4">
        <GoogleSignIn />
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-[rgba(245,166,35,0.15)]" />
          <span className="font-mono text-xs text-muted">or</span>
          <div className="flex-1 h-px bg-[rgba(245,166,35,0.15)]" />
        </div>
        <ConnectWallet />
      </div>

      <p className="font-mono text-xs text-muted text-center">
        By continuing you agree to our terms of service.
      </p>
    </div>
  )
}
