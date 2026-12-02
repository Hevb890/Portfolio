import siteConfig from "./site-config.json" with { type: "json" };

/** @type {import('next').NextConfig} */
const basePath = new URL(siteConfig.siteUrl).pathname.replace(/\/$/, "");

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["three"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
