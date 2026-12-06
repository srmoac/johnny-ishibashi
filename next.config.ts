import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Next 16 exige a lista de qualidades permitidas (75 = padrão, 90 = foto ampliada).
    qualities: [75, 90],
  },
};

export default nextConfig;
