/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // Verified separately via `npx tsc --noEmit`
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { dev }) => {
    // Avoid OneDrive / Windows file-system locking on .pack.gz cache files
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
