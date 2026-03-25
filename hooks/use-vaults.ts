"use client"

import { useState, useEffect } from "react"

type Vault = {
  id: string
  name: string
  description: string | null
  isPublic: boolean
  status: string
  contractAddress: string | null
  owner: { id: string; name: string | null; username: string | null }
  _count: { wishes: number; members: number }
}

export function useVaults() {
  const [vaults, setVaults] = useState<Vault[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/vaults")
      .then((r) => r.json())
      .then((d) => {
        if (d.message) throw new Error(d.message)
        setVaults(d.vaults ?? [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [])

  return { vaults, isLoading, error }
}
