import { StatsCard } from "@/components/shared/stats-card"

interface VaultStatsProps {
  balance: number
  memberCount: number
  winnerCount: number
  contributionAmount: number
}

export function VaultStats({ balance, memberCount, winnerCount, contributionAmount }: VaultStatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <StatsCard label="Pool balance" value={`${balance.toFixed(2)} USDC`} />
      <StatsCard label="Members" value={memberCount} />
      <StatsCard label="Winners" value={winnerCount} />
      <StatsCard label="Entry fee" value={`${contributionAmount} USDC`} />
    </div>
  )
}
