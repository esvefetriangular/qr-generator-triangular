import type { NextConfig } from "next";
import { NO_INDEX_HEADER } from "./src/constants/seo";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Herramienta interna: ninguna respuesta debe indexarse en buscadores.
  async headers() {
    return [
      {
        source: NO_INDEX_HEADER.source,
        headers: [{ key: NO_INDEX_HEADER.key, value: NO_INDEX_HEADER.value }],
      },
    ];
  },
};

export default nextConfig;
