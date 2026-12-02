/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/Portfolio",
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["three"],
};

export default nextConfig;
