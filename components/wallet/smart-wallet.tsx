"use client"

import { useAccount, useConnect, useDisconnect } from "wagmi"
import { coinbaseWallet } from "wagmi/connectors"
import { formatAddress } from "@/lib/utils/format"
import { Button } from "@/components/ui/button"

export function SmartWallet() {
  const { address, isConnected } = useAccount()
  const { connect, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-gold">
          {formatAddress(address)}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => disconnect()}
        >
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      disabled={isPending}
      onClick={() =>
        connect({
          connector: coinbaseWallet({
            appName: "AngelVow",
           preference: { options: "smartWalletOnly" },
          }),
        })
      }
    >
      {isPending ? "Connecting..." : "Connect Wallet"}
    </Button>
  )
}
