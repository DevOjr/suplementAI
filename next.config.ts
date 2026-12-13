import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Os produtos usam SVGs locais em public/images/products.
    // Habilita a otimização de SVG pelo next/image sem depender de rede.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    // Fotos reais dos anúncios do Mercado Livre (catálogo real).
    remotePatterns: [
      { protocol: "https", hostname: "http2.mlstatic.com" },
    ],
  },
};

export default nextConfig;
