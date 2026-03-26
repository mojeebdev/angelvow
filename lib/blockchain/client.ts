import { http, createConfig } from "wagmi"
import { base } from "wagmi/chains"
import { coinbaseWallet, metaMask, injected } from "wagmi/connectors"

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [
    injected(),
    metaMask(),
    coinbaseWallet({
      appName: "AngelVow",
      preference: { options: "all" },
    }),
  ],
  transports: {
    [base.id]: http(process.env.NEXT_PUBLIC_BASE_RPC_URL),
  },
  ssr: true,
})