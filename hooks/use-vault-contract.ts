import { useWriteContract, useReadContract } from "wagmi"
import { ANGELVOW_VAULT_ADDRESS, ANGELVOW_VAULT_ABI, USDC_ADDRESS, USDC_ABI } from "@/lib/blockchain/contracts"
import { base } from "wagmi/chains"
import { parseUnits } from "viem"

// Create a vault on-chain
export function useCreateVault() {
  const { writeContractAsync, isPending } = useWriteContract()

  async function createVault(
    name: string,
    contributionAmountUSDC: string,
    maxMembers: number,
    winnerCount: number,
    deadlineTimestamp: bigint
  ) {
    const amount = parseUnits(contributionAmountUSDC, 6)
    return writeContractAsync({
      address: ANGELVOW_VAULT_ADDRESS,
      abi: ANGELVOW_VAULT_ABI,
      functionName: "createVault",
      args: [name, amount, BigInt(maxMembers), BigInt(winnerCount), deadlineTimestamp],
      chainId: base.id,
    })
  }

  return { createVault, isPending }
}

// Join a vault — approve USDC then call join()
export function useJoinVault() {
  const { writeContractAsync, isPending } = useWriteContract()

  async function join(vaultId: bigint, contributionAmountRaw: bigint) {
    // Step 1: Approve USDC
    await writeContractAsync({
      address: USDC_ADDRESS,
      abi: USDC_ABI,
      functionName: "approve",
      args: [ANGELVOW_VAULT_ADDRESS, contributionAmountRaw],
      chainId: base.id,
    })

    // Step 2: Join
    return writeContractAsync({
      address: ANGELVOW_VAULT_ADDRESS,
      abi: ANGELVOW_VAULT_ABI,
      functionName: "join",
      args: [vaultId],
      chainId: base.id,
    })
  }

  return { join, isPending }
}

// Distribute vault after deadline
export function useDistributeVault() {
  const { writeContractAsync, isPending } = useWriteContract()

  async function distribute(vaultId: bigint) {
    return writeContractAsync({
      address: ANGELVOW_VAULT_ADDRESS,
      abi: ANGELVOW_VAULT_ABI,
      functionName: "distribute",
      args: [vaultId],
      chainId: base.id,
    })
  }

  return { distribute, isPending }
}

// Refund from undistributed expired vault
export function useVaultRefund() {
  const { writeContractAsync, isPending } = useWriteContract()

  async function refund(vaultId: bigint) {
    return writeContractAsync({
      address: ANGELVOW_VAULT_ADDRESS,
      abi: ANGELVOW_VAULT_ABI,
      functionName: "refund",
      args: [vaultId],
      chainId: base.id,
    })
  }

  return { refund, isPending }
}

// Read vault on-chain data
export function useVaultOnChain(vaultId: bigint | undefined) {
  return useReadContract({
    address: ANGELVOW_VAULT_ADDRESS,
    abi: ANGELVOW_VAULT_ABI,
    functionName: "getVault",
    args: vaultId !== undefined ? [vaultId] : undefined,
    chainId: base.id,
    query: { enabled: vaultId !== undefined },
  })
}

// Check membership
export function useIsMember(vaultId: bigint | undefined, address: `0x${string}` | undefined) {
  return useReadContract({
    address: ANGELVOW_VAULT_ADDRESS,
    abi: ANGELVOW_VAULT_ABI,
    functionName: "isMember",
    args: vaultId !== undefined && address ? [vaultId, address] : undefined,
    chainId: base.id,
    query: { enabled: vaultId !== undefined && !!address },
  })
}

// Check winner status
export function useIsWinner(vaultId: bigint | undefined, address: `0x${string}` | undefined) {
  return useReadContract({
    address: ANGELVOW_VAULT_ADDRESS,
    abi: ANGELVOW_VAULT_ABI,
    functionName: "isWinner",
    args: vaultId !== undefined && address ? [vaultId, address] : undefined,
    chainId: base.id,
    query: { enabled: vaultId !== undefined && !!address },
  })
}

// Get winners list
export function useVaultWinners(vaultId: bigint | undefined) {
  return useReadContract({
    address: ANGELVOW_VAULT_ADDRESS,
    abi: ANGELVOW_VAULT_ABI,
    functionName: "getWinners",
    args: vaultId !== undefined ? [vaultId] : undefined,
    chainId: base.id,
    query: { enabled: vaultId !== undefined },
  })
}
