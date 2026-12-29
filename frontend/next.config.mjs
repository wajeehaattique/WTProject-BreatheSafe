const backendUrl = process.env.BACKEND_URL?.replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    if (!backendUrl) return [];

    // beforeFiles runs before our own routes, so the real backend
    // replaces the sample API in app/api/air/route.js.
    return {
      beforeFiles: [
        { source: "/api/:path*", destination: `${backendUrl}/api/:path*` },
      ],
    };
  },
};

export default nextConfig;
