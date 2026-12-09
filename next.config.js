/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
      },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['firebase-admin', 'bcryptjs', '@vercel/blob', 'undici'],
  },
}

module.exports = nextConfig
