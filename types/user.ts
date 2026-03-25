export interface UserProfile {
  id: string
  name: string | null
  email: string | null
  image: string | null
  username: string | null
  walletAddress: string | null
  createdAt: Date
}
