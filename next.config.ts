import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Os produtos usam SVGs locais em public/images/products.
    // Habilita a otimização de SVG pelo next/image sem depender de rede.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
  },
};

export default nextConfig;
