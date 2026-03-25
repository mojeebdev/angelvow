export type WishStatus = "ACTIVE" | "FUNDED" | "EXPIRED" | "CANCELLED"

export interface Wish {
  id: string
  title: string
  description: string
  imageUrl: string | null
  goalAmount: string
  raisedAmount: string
  deadline: Date | string | null
  isUrgent: boolean
  status: string
  userId: string
  vaultId: string | null
  createdAt: Date | string
  updatedAt: Date | string
}
