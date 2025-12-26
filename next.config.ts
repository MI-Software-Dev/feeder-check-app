import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  basePath: "/feeder-check",
  assetPrefix: "/feeder-check",
  redirects: async () => {
    return [
      {
        source: "/",
        destination: "/feeder-check",
        permanent: false,
        basePath: false,
      },
    ];
  }
};

export default nextConfig;
