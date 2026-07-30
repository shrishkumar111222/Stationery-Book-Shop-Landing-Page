import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: process.env.NODE_ENV === "production" ? "/Stationery-Book-Shop-Landing-Page" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/Stationery-Book-Shop-Landing-Page/" : "",
};

export default nextConfig;
