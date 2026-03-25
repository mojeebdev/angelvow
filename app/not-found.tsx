import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h2 className="font-cormorant text-4xl text-gold">404</h2>
      <p className="font-mono text-sm text-muted">This page does not exist.</p>
      <Link href="/" className="font-mono text-sm text-orange underline">
        Go home
      </Link>
    </div>
  )
}
