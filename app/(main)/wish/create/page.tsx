import { WishForm } from "@/components/wishes/wish-form"

export default function CreateWishPage() {
  return (
    <div className="max-w-xl mx-auto py-4">
      {/* Header */}
      <div className="mb-10">
        <p
          className="font-mono text-xs tracking-widest uppercase mb-2"
          style={{ color: "rgba(245,166,35,0.6)" }}
        >
          New wish
        </p>
        <h1
          className="text-4xl sm:text-5xl font-semibold leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}
        >
          Make a Wish
        </h1>
        <p className="mt-3 text-sm font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>
          Share what you need. The community is listening.
        </p>
      </div>

      <WishForm />
    </div>
  )
}