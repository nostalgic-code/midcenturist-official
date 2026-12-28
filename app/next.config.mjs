const apiUrl = new URL(process.env.NEXT_PUBLIC_API_URL || 'https://midcenturist-api.onrender.com')

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // The API this build points at, including http://localhost while testing
      {
        protocol: apiUrl.protocol.slice(0, -1),
        hostname: apiUrl.hostname,
        port: apiUrl.port,
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
