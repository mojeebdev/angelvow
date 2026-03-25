"use client"

type User = {
  id: string
  name: string | null
  username: string | null
  image: string | null
  walletAddress: string | null
}

export function ProfileHeader({ user }: { user: User }) {
  return (
    <div className="flex items-start gap-5">
      {user.image ? (
        <img src={user.image} alt="" className="w-16 h-16 rounded-full shrink-0" />
      ) : (
        <div className="w-16 h-16 rounded-full shrink-0 flex items-center justify-center text-2xl font-semibold"
          style={{ background: "rgba(245,166,35,0.15)", color: "#F5A623", fontFamily: "'Cormorant Garamond', serif" }}>
          {(user.name ?? "?")[0]}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F0E6D3" }}>
          {user.name ?? "Anonymous"}
        </h1>
        {user.username && (
          <p className="font-mono text-xs mt-0.5" style={{ color: "rgba(245,166,35,0.6)" }}>@{user.username}</p>
        )}
        {user.walletAddress && (
          <p className="font-mono text-[10px] mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
            {user.walletAddress.slice(0, 10)}...{user.walletAddress.slice(-6)}
          </p>
        )}
      </div>
    </div>
  )
}
