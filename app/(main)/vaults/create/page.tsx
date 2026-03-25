import { VaultForm } from "@/components/vaults/vault-form"

export default function CreateVaultPage() {
  return (
    <div className="max-w-xl mx-auto py-4">
      <div className="mb-10">
        <p className="font-mono text-xs tracking-widest uppercase mb-2" style={{ color: "rgba(245,166,35,0.6)" }}>
          New vault
        </p>
        <h1
          className="text-4xl sm:text-5xl font-semibold leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}
        >
          Create a Vault
        </h1>
        <p className="mt-3 text-sm font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>
          Start a shared charity pool. Others can join and link their wishes.
        </p>
      </div>
      <VaultForm />
    </div>
  )
}