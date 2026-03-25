interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
      <p className="text-2xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#E8712A" }}>
        Something went wrong
      </p>
      {message && (
        <p className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{message}</p>
      )}
      {onRetry && (
        <button onClick={onRetry} className="mt-2 font-mono text-xs underline" style={{ color: "rgba(245,166,35,0.6)" }}>
          Try again
        </button>
      )}
    </div>
  )
}
