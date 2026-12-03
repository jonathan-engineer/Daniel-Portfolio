/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                hostname: "**",
            },
        ],
    },
    async headers() {
        return [
            {
                source: "/yuto-share.jpg",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=3600, must-revalidate",
                    },
                    {
                        key: "Content-Type",
                        value: "image/jpeg",
                    },
                ],
            },
            {
                source: "/og-image.png",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=3600, must-revalidate",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
