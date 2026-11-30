import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: false,
  transpilePackages: ["@shramsetu/contracts", "@shramsetu/i18n"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
