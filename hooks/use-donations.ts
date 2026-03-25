"use client"

import { useState, useEffect } from "react"

type Donation = {
  id: string
  amount: string
  txHash: string | null
  message: string | null
  donorWallet: string | null
  createdAt: string
  wish: { id: string; title: string }
}

export function useDonations(wishId?: string) {
  const [donations, setDonations] = useState<Donation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const url = wishId ? `/api/donations?wishId=${wishId}` : "/api/donations"
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        if (d.message) throw new Error(d.message)
        setDonations(d.donations ?? [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false))
  }, [wishId])

  return { donations, isLoading, error }
}
