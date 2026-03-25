export type WishInput = {
  title: string
  description: string
  goalAmount: string
  deadline?: string
  category?: string
  isUrgent?: boolean
  isAnonymous?: boolean
  vaultId?: string
}

export function validateWish(data: unknown): { success: boolean; data?: WishInput; error?: string } {
  const d = data as WishInput
  if (!d?.title?.trim()) return { success: false, error: "Title is required" }
  if (!d?.description?.trim()) return { success: false, error: "Description is required" }
  if (!d?.goalAmount || isNaN(Number(d.goalAmount)) || Number(d.goalAmount) <= 0) {
    return { success: false, error: "Valid goal amount is required" }
  }
  if (d.deadline && isNaN(new Date(d.deadline).getTime())) {
    return { success: false, error: "Invalid deadline" }
  }
  return { success: true, data: d }
}
