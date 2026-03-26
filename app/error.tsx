"use client"
import { useEffect } from "react"

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div style={{
      minHeight: "60vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24, textAlign: "center",
    }}>
      <div>
        <p style={{
          fontFamily: "var(--font-playfair), serif",
          fontSize: 80, fontWeight: 400, lineHeight: 1,
          color: "rgba(26,20,16,0.07)", marginBottom: 16,
        }}>
          
          !
        </p>
        <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: 28, fontWeight: 400, color: "#1A1410", marginBottom: 10 }}>
          Something went wrong
        </h1>
        <p style={{ fontSize: 13, color: "rgba(26,20,16,0.45)", marginBottom: 28 }}>
          {error.message || "An unexpected error occurred."}
        </p>
        <button onClick={reset} className="btn-primary">
          Try again
        </button>
      </div>
    </div>
  )
}
