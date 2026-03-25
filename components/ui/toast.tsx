export function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-4 right-4 bg-[#1A2030] border border-[rgba(245,166,35,0.2)] rounded-lg px-4 py-3 font-mono text-sm text-foreground">
      {message}
    </div>
  )
}
