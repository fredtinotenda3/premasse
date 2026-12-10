import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  typescript: {
    // Type errors were previously ignored for every build, which hid real
    // bugs (e.g. enum keys that don't exist in the Prisma schema). Type
    // checking is now ON by default. Run `npx tsc --noEmit` locally and fix
    // anything it reports. Only if a deploy is blocked and you need a
    // temporary escape hatch, set IGNORE_TS_BUILD_ERRORS=1 in Vercel.
    ignoreBuildErrors: process.env.IGNORE_TS_BUILD_ERRORS === "1",
  },
};

export default nextConfig;
