export type VaultInput = {
  name: string
  description?: string
  isPublic?: boolean
  contributionAmount?: string
  maxMembers?: number
  winnerCount?: number
  deadline?: string
}

export function validateVault(data: unknown): { success: boolean; data?: VaultInput; error?: string } {
  const d = data as VaultInput
  if (!d?.name?.trim()) return { success: false, error: "Vault name is required" }
  if (d.maxMembers !== undefined && d.maxMembers < 2) {
    return { success: false, error: "At least 2 max members required" }
  }
  if (d.winnerCount !== undefined && d.maxMembers !== undefined && d.winnerCount >= d.maxMembers) {
    return { success: false, error: "Winners must be less than max members" }
  }
  return { success: true, data: d }
}
