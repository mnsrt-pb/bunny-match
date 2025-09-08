import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      base: "/bunny-match/",
      workbox: {
        globPatterns: [
          '**/*.{js,css,html,ico,png,jpg,svg,mp3,woff,woff2,ttf,eot}'
        ],
        maximumFileSizeToCacheInBytes: 50 * 1024 * 1024,
      },
      manifest: {
        name: "Bunny Match",
        short_name: "BunnyMatch",
        description:
          "A relaxing memory card game",
        theme_color: "#ea638c",
        background_color: "#ffd9da",
        display: "standalone",
        orientation: "portrait",
        start_url: "/bunny-match/",
        scope: "/bunny-match/",
        display_override: ["window-controls-overlay", "standalone"],
        categories: ["games", "entertainment"],
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  base: "/bunny-match/",
});
