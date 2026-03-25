import { wagmiConfig } from "@/lib/blockchain/client"
import { getAccount, disconnect, reconnect } from "wagmi/actions"

export function getWalletAccount() {
  return getAccount(wagmiConfig)
}

export async function disconnectWallet() {
  await disconnect(wagmiConfig)
}

export async function reconnectWallet() {
  await reconnect(wagmiConfig)
}
