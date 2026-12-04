import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Tira das páginas o header X-Powered-By: Next.js.
  poweredByHeader: false,

  // A raiz do site leva ao painel; quem não estiver logado é mandado para o login pelo proxy.
  async redirects() {
    return [{ source: "/", destination: "/painel", permanent: false }];
  },
};

export default nextConfig;
