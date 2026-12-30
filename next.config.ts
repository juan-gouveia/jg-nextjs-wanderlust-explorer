import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Solo se permiten imágenes remotas de Unsplash (las de data/experiences.ts).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
