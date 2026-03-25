import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      "@base-org/account": false,
      "@metamask/sdk": false,
      "porto": false,
      "porto/internal": false,
      "@safe-global/safe-apps-sdk": false,
      "@safe-global/safe-apps-provider": false,
      "@walletconnect/ethereum-provider": false,
    }
    return config
  },
}

export default nextConfig
