import { useAccount, useDisconnect } from "wagmi"
import { useReadContract } from "wagmi"
import { base } from "wagmi/chains"
import { USDC_ADDRESS } from "@/lib/utils/constants"

const ERC20_ABI = [
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
] as const

export function useWallet() {
  const { address, isConnected, chainId } = useAccount()
  const { disconnect } = useDisconnect()

  const { data: rawBalance } = useReadContract({
    address: USDC_ADDRESS as `0x${string}`,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: base.id,
    query: { enabled: !!address },
  })


  const balance = rawBalance
    ? { value: rawBalance, formatted: (Number(rawBalance) / 1e6).toFixed(2) }
    : null

  return { address, isConnected, chainId, balance, disconnect }
}