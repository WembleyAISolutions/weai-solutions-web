import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the workspace root to this project (a lockfile exists in $HOME).
  outputFileTracingRoot: projectRoot,
  // The page was at /platform for a short time on 29 Dec 2026.
  redirects: async () => [{ source: "/platform", destination: "/platforms", permanent: true }],
};

export default nextConfig;
