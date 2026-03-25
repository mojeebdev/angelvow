export type UserInput = {
  username?: string
  walletAddress?: string
}

export function validateUser(data: unknown): { success: boolean; data?: UserInput; error?: string } {
  const d = data as UserInput
  if (d?.username) {
    if (d.username.length < 3) return { success: false, error: "Username must be at least 3 characters" }
    if (d.username.length > 30) return { success: false, error: "Username must be under 30 characters" }
    if (!/^[a-z0-9_]+$/.test(d.username)) {
      return { success: false, error: "Username can only contain lowercase letters, numbers, and underscores" }
    }
  }
  if (d?.walletAddress && !/^0x[a-fA-F0-9]{40}$/.test(d.walletAddress)) {
    return { success: false, error: "Invalid wallet address" }
  }
  return { success: true, data: d }
}
