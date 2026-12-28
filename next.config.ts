import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Obras de los museos en el visor: los originales pesan varios MB
    remotePatterns: [new URL("https://images.metmuseum.org/CRDImages/**"), new URL("https://openaccess-cdn.clevelandart.org/**")],
    minimumCacheTTL: 2678400, // 31 días: las imágenes de los museos no cambian
  },
};

export default nextConfig;
