import { GoogleSignIn } from "@/components/auth/google-sign-in"

export default function LoginPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #FBF7F2 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{
        width: "100%", maxWidth: 420,
        background: "#fff",
        border: "1px solid rgba(26,20,16,0.08)",
        borderRadius: 20,
        padding: "44px 40px",
        boxShadow: "0 8px 40px rgba(26,20,16,0.08)",
        textAlign: "center",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 32 }}>
          <svg width="28" height="28" viewBox="0 0 200 200" fill="none">
            <polygon points="100,18 149,46 149,102 100,130 51,102 51,46" stroke="#E07B39" strokeWidth="10" fill="none"/>
            <polygon points="100,46 121,58 121,82 100,94 79,82 79,58" stroke="#E07B39" strokeWidth="5" fill="none" opacity="0.45"/>
            <circle cx="100" cy="70" r="9" fill="#E07B39"/>
          </svg>
          <span style={{ fontFamily: "var(--font-playfair), serif", fontSize: 22, fontWeight: 500, color: "#1A1410" }}>
            Angel<span style={{ color: "#E07B39" }}>Vow</span>
          </span>
        </div>

        <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: 26, fontWeight: 400, color: "#1A1410", marginBottom: 8 }}>
          Welcome back
        </h1>
        <p style={{ fontSize: 13, color: "rgba(26,20,16,0.45)", marginBottom: 32, lineHeight: 1.6 }}>
          Sign in to make wishes, fund others,<br />and join the community.
        </p>

        <GoogleSignIn />

        <p style={{ marginTop: 24, fontSize: 11, color: "rgba(26,20,16,0.3)", lineHeight: 1.7 }}>
          By signing in, you agree to our{" "}
          <a href="/terms" style={{ color: "#E07B39", textDecoration: "none" }}>Terms</a>
          {" "}and{" "}
          <a href="/legal" style={{ color: "#E07B39", textDecoration: "none" }}>Privacy Policy</a>.
        </p>
      </div>
    </div>
  )
}
