export interface TransactionResult {
  hash: string
  status: "pending" | "success" | "failed"
}
