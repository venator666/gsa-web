import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Hanya placeholder Pexels. Hapus bila semua foto sudah pindah ke public/images/proyek/.
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
