import { VaultForm } from "@/components/vaults/vault-form"

export default function CreateVaultPage() {
  return (
    <div className="max-w-xl mx-auto py-12">
      <div className="mb-10 pb-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p className="font-mono text-[10px] tracking-widest uppercase mb-3" style={{ color: "rgba(245,166,35,0.5)" }}>
          New Vault
        </p>
        <h1 className="text-5xl font-light leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3", letterSpacing: "0.01em" }}>
          Create a Vault
        </h1>
        <p className="mt-3 font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.04em" }}>
          Start a shared pool. Others can join and link their wishes.
        </p>
      </div>
      <VaultForm />
    </div>
  )
}
