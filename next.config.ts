import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
    sassOptions: {
        additionalData: `@use "${path.resolve(process.cwd(), "styles/_shared.scss")}" as *;`,
    },
};

export default nextConfig;