/** @type {import('next').NextConfig} */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  // Vercel uses the default output. `npm run export` builds a static copy in /out.
  ...(isExport ? { output: "export", trailingSlash: true } : {}),
  images: { unoptimized: isExport },
  reactStrictMode: true,
};

export default nextConfig;
