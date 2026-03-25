export type VaultStatus = "ACTIVE" | "CLOSED" | "DISTRIBUTING"

export interface Vault {
  id: string
  name: string
  description: string | null
  imageUrl: string | null
  isPublic: boolean
  status: VaultStatus
  contractAddress: string | null
  chainId: number | null
  ownerId: string
  createdAt: Date
  updatedAt: Date
}
