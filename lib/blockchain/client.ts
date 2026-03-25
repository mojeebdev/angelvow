import { http, createConfig } from "wagmi"
import { base } from "wagmi/chains"
import { coinbaseWallet } from "wagmi/connectors"

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [
    coinbaseWallet({
      appName: "AngelVow",
      preference: { options: "smartWalletOnly" },
    }),
  ],
  transports: {
    [base.id]: http(),
  },
  ssr: true,
})