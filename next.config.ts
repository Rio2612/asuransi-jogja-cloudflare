import type { NextConfig } from "next";

// Static export untuk Cloudflare Pages (hasil build ada di folder "out").
// Redirect diatur di public/_redirects, header di public/_headers.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
  poweredByHeader: false,
};

export default nextConfig;
