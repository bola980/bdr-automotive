import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export for GitHub Pages (project site: bola980.github.io/bdr-automotive).
     basePath makes every asset and route live under /bdr-automotive. */
  output: "export",
  basePath: "/bdr-automotive",
  images: {
    // No image-optimization server on a static export.
    unoptimized: true,
  },
};

export default nextConfig;
