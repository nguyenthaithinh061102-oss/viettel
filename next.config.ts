import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid 308 slash ↔ no-slash loops with the static LP under public/
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: "/dashboard",
        destination: "/",
        permanent: false,
      },
      {
        source: "/ai",
        destination: "/",
        permanent: true,
      },
      {
        source: "/goi-cuoc/xem",
        destination: "/internet/xem",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/lap-wifi-viettel",
        destination: "/lap-wifi-viettel/index.html",
      },
      {
        source: "/lap-wifi-viettel/",
        destination: "/lap-wifi-viettel/index.html",
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@base-ui/react",
      "framer-motion",
    ],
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
