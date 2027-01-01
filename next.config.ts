import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Next 16 exige a lista de qualidades permitidas (75 = padrão, 90 = foto ampliada).
    qualities: [75, 90],
  },
  // VERSÃO DE TESTE: fora dos buscadores.
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] }];
  },
};

export default nextConfig;
