import type { NextConfig } from "next";
import path from "path";

// Backend origin to proxy /api/* to. Set BACKEND_ORIGIN on Vercel to the
// Render URL (e.g. https://matoshreecabs.onrender.com). Locally it falls
// back to the dev identity service. Proxying keeps API calls same-origin,
// so the browser never does a cross-origin (CORS) request.
const BACKEND_ORIGIN = process.env.BACKEND_ORIGIN ?? "http://localhost:4001";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname, "..", ".."),
  },
  // There is no booking page; the form is on the home page.
  async redirects() {
    return [{ source: "/book", destination: "/#home", permanent: true }];
  },
  // Images and the logo can change under the same name, so browsers keep
  // them for a week rather than forever.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/logo.png", headers: cache },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_ORIGIN}/api/:path*`,
      },
    ];
  },
  // The floating "N" dev-tools badge only ever shows in local `next dev` —
  // real visitors and production builds never see it — but it's a
  // distraction while working, so turn it off.
  devIndicators: false,
};

export default nextConfig;