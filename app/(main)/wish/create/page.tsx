import { WishForm } from "@/components/wishes/wish-form"

export default function CreateWishPage() {
  return (
    <div>
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        padding: "52px 28px 44px",
      }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#E07B39", marginBottom: 14 }}>
            New Wish
          </p>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 400, color: "#1A1410", marginBottom: 10 }}>
            Make a Wish
          </h1>
          <p style={{ fontSize: 14, color: "rgba(26,20,16,0.5)" }}>
            Share what you need. The community is listening.
          </p>
        </div>
      </div>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 28px 80px" }}>
        <WishForm />
      </div>
    </div>
  )
}
