import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/ilxyr-site" : undefined,
  assetPrefix: isGitHubPages ? "/ilxyr-site/" : undefined,
  trailingSlash: isGitHubPages,
  images: { unoptimized: true },
  typescript: isGitHubPages
    ? { tsconfigPath: "tsconfig.pages.json" }
    : undefined,
};

export default nextConfig;
