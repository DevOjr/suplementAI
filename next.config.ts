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
      { protocol: "https", hostname: "superofertas.promo" },
      { protocol: "https", hostname: "dmvfarma.vtexassets.com" },
      { protocol: "https", hostname: "www.giganticsuplementos.com.br" },
      { protocol: "https", hostname: "static.netshoes.com.br" },
      { protocol: "https", hostname: "dnanimal.com.br" },
      { protocol: "https", hostname: "panvelprd.vteximg.com.br" },
      { protocol: "https", hostname: "http2.mlstatic.com" },
      { protocol: "https", hostname: "imgs.casasbahia.com.br" },
      { protocol: "https", hostname: "bodyburndistribuidora.com" },
      { protocol: "https", hostname: "acdn-us.mitiendanube.com" },
      { protocol: "https", hostname: "machadosupermercados.agilecdn.com.br" },
      { protocol: "https", hostname: "images-cdn.kyte.site" },
      { protocol: "https", hostname: "meumundofit.com.br" },
      { protocol: "https", hostname: "assets.pechinchou.com.br" },
      { protocol: "https", hostname: "dcdn-us.mitiendanube.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "eletropromobr.com.br" },
      { protocol: "https", hostname: "portalnewgen.com.br" },
      { protocol: "https", hostname: "www.madrugaosuplementos.com.br" },
    ],
  },
};

export default nextConfig;
