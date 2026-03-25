import { useWriteContract, useReadContract, useWaitForTransactionReceipt } from "wagmi"
import { ANGELVOW_WISH_ADDRESS, ANGELVOW_WISH_ABI, USDC_ADDRESS, USDC_ABI } from "@/lib/blockchain/contracts"
import { base } from "wagmi/chains"
import { parseUnits } from "viem"

// Approve USDC then donate to a wish
export function useDonateToWish() {
  const { writeContractAsync, isPending: isApprovePending } = useWriteContract()

  async function donate(wishId: bigint, amountUSDC: string) {
    const amount = parseUnits(amountUSDC, 6)

    // Step 1: Approve USDC
    const approveTx = await writeContractAsync({
      address: USDC_ADDRESS,
      abi: USDC_ABI,
      functionName: "approve",
      args: [ANGELVOW_WISH_ADDRESS, amount],
      chainId: base.id,
    })

    // Step 2: Donate
    const donateTx = await writeContractAsync({
      address: ANGELVOW_WISH_ADDRESS,
      abi: ANGELVOW_WISH_ABI,
      functionName: "donate",
      args: [wishId, amount],
      chainId: base.id,
    })

    return { approveTx, donateTx }
  }

  return { donate, isPending: isApprovePending }
}

// Read on-chain wish data
export function useWishOnChain(wishId: bigint | undefined) {
  return useReadContract({
    address: ANGELVOW_WISH_ADDRESS,
    abi: ANGELVOW_WISH_ABI,
    functionName: "getWish",
    args: wishId !== undefined ? [wishId] : undefined,
    chainId: base.id,
    query: { enabled: wishId !== undefined },
  })
}

// Refund from expired unfunded wish
export function useWishRefund() {
  const { writeContractAsync, isPending } = useWriteContract()

  async function refund(wishId: bigint) {
    return writeContractAsync({
      address: ANGELVOW_WISH_ADDRESS,
      abi: ANGELVOW_WISH_ABI,
      functionName: "refund",
      args: [wishId],
      chainId: base.id,
    })
  }

  return { refund, isPending }
}
