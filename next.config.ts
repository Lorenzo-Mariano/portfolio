import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            new URL(
                "https://vbxjhxkxx65ggjwq.public.blob.vercel-storage.com/**",
            ),
        ],
    },
};

export default nextConfig;
