import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js dev mode blocks cross-origin requests to its own dev resources
  // (HMR websocket, dynamically-imported chunks like the map component) from
  // any host other than localhost. Add the LAN IP/hostname of every device
  // you open the dev server from here, otherwise pages that lazy-load a
  // client component (e.g. /map) get stuck on their loading state forever
  // with no visible error.
  allowedDevOrigins: ["192.168.100.124"],

  // The map used to live at /map; it's the homepage now.
  async redirects() {
    return [{ source: "/map", destination: "/", permanent: true }];
  },
};

export default nextConfig;
