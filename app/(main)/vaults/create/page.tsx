import { VaultForm } from "@/components/vaults/vault-form"

export default function CreateVaultPage() {
  return (
    <div>
      <div style={{
        background: "linear-gradient(135deg, #F5EBD8 0%, #FCEEE0 60%, #F5E6D0 100%)",
        padding: "52px 28px 44px",
      }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#E07B39", marginBottom: 14 }}>
            New Vault
          </p>
          <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 400, color: "#1A1410", marginBottom: 10 }}>
            Create a Vault
          </h1>
          <p style={{ fontSize: 14, color: "rgba(26,20,16,0.5)" }}>
            Start a shared pool. Others can join and link their wishes.
          </p>
        </div>
      </div>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 28px 80px" }}>
        <VaultForm />
      </div>
    </div>
  )
}
