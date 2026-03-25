"use client"

import { useState, useEffect } from "react"

type Wish = {
  id: string
  title: string
  description: string
  goalAmount: string
  raisedAmount: string
  deadline: string | null
  isUrgent: boolean
  status: string
  user: { id: string; name: string | null; username: string | null; image: string | null }
  vault: { id: string; name: string } | null
  _count: { donations: number }
}

type UseWishesOptions = {
  urgent?: boolean
  vaultId?: string
  limit?: number
}

export function useWishes(options: UseWishesOptions = {}) {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams()
    if (options.urgent) params.set("urgent", "true")
    if (options.vaultId) params.set("vaultId", options.vaultId)
    if (options.limit) params.set("limit", String(options.limit))

    fetch(`/api/wishes?${params}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.message) throw new Error(d.message)
        setWishes(d.wishes ?? [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [options.urgent, options.vaultId, options.limit])

  return { wishes, isLoading, error }
}
