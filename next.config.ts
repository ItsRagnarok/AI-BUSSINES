import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["unpdf"],
  // Ruta de sincronizare citește fișierele bibliotecii la rulare, pe Vercel.
  outputFileTracingIncludes: {
    "/api/admin/sync-library": ["./knowledge/**/*"],
  },
};

export default nextConfig;
