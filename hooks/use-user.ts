import { useSession } from "next-auth/react"

export function useUser() {
  const { data: session, status } = useSession()
  return {
    user: session?.user ?? null,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
  }
}
