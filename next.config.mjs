/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    turbopack: {},
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
    // Disable source map warnings
    webpack: (config, { isServer }) => {
        if (!isServer) {
            config.devtool = false
        }
        return config
    },
}

export default nextConfig
