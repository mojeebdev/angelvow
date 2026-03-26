import Link from "next/link"

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#FBF7F2",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24, textAlign: "center",
    }}>
      <div>
        <p style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 96, fontWeight: 400, lineHeight: 1,
          color: "rgba(26,20,16,0.07)", marginBottom: 16,
        }}>
          404
        </p>
        <h1 style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 32, fontWeight: 400, color: "#1A1410", marginBottom: 12,
        }}>
          Page not found
        </h1>
        <p style={{ fontSize: 14, color: "rgba(26,20,16,0.45)", marginBottom: 32 }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/feed" className="btn-primary">
          Back to Feed
        </Link>
      </div>
    </div>
  )
}
