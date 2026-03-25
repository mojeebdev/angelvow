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
    [base.id]: http(),
  },
  ssr: true,
})
