import type { NextConfig } from "next";

// GH_PAGES=true → статический экспорт под суб-путь /slk-labs-v2 (GitHub Pages).
// Локальная сборка/дев без флага — обычный режим.
const isPages = process.env.GH_PAGES === "true";

const nextConfig: NextConfig = isPages
  ? {
      output: "export",
      images: { unoptimized: true },
      basePath: "/slk-labs-v2",
      assetPrefix: "/slk-labs-v2",
    }
  : {};

export default nextConfig;
