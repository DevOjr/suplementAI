import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Os produtos usam SVGs locais em public/images/products.
    // Habilita a otimização de SVG pelo next/image sem depender de rede.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    // Fotos reais dos produtos do catálogo (CDNs das lojas/marcas).
    remotePatterns: [
      { protocol: "https", hostname: "cdn.awsli.com.br" },
      { protocol: "https", hostname: "product-data.raiadrogasil.io" },
      { protocol: "https", hostname: "images.tcdn.com.br" },
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "cdn.dooca.store" },
    ],
  },
};

export default nextConfig;
