export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <main style={{ flex: 1 }}>
        {children}
      </main>
    </div>
  )
}
