import { WishForm } from "@/components/wishes/wish-form"

export default function CreateWishPage() {
  return (
    <div className="max-w-xl mx-auto py-12">
      <div className="mb-10 pb-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p className="font-mono text-[10px] tracking-widest uppercase mb-3" style={{ color: "rgba(245,166,35,0.5)" }}>
          New Wish
        </p>
        <h1 className="text-5xl font-light leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3", letterSpacing: "0.01em" }}>
          Make a Wish
        </h1>
        <p className="mt-3 font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "0.04em" }}>
          Share what you need. The community is listening.
        </p>
      </div>
      <WishForm />
    </div>
  )
}
