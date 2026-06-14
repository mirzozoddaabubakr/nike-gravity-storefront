import type { NextConfig } from "next";
import { GITHUB_REPO_BASE_PATH } from "./src/lib/site";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? GITHUB_REPO_BASE_PATH : "";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: isGithubPages,
  images: {
    unoptimized: isGithubPages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
