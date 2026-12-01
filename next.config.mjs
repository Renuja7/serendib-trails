/** @type {import('next').NextConfig} */

// GitHub Pages serves the site from https://<user>.github.io/<repo>/,
// so every link and asset needs the repo name as a prefix.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath,
  images: {
    // GitHub Pages has no image server, so images are served as-is.
    unoptimized: true,
  },
};

export default nextConfig;
