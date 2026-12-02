// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    plugins: [
      VitePWA({
        outDir: "dist/client",
        filename: "sw.js",
        strategies: "generateSW",
        injectRegister: null,
        registerType: "autoUpdate",
        manifest: false,
        devOptions: { enabled: false },
        includeAssets: ["icons/*.png", "manifest.webmanifest"],
        workbox: {
          navigateFallback: null,
          globPatterns: ["**/*.{js,css,png,jpg,webmanifest}"],
          maximumFileSizeToCacheInBytes: 6000000,
          runtimeCaching: [
            {
              urlPattern: ({ request, url }) =>
                request.mode === "navigate" &&
                url.origin === self.location.origin &&
                url.pathname === "/" &&
                !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
              options: { networkTimeoutSeconds: 5 },
            },
            {
              urlPattern: ({ request, url }) =>
                url.origin === self.location.origin &&
                /\/assets\/.+-[^/]+\.(?:js|css|png|jpg|webp|woff2)$/.test(url.pathname) &&
                request.method === "GET",
              handler: "CacheFirst",
              options: { cacheName: "lunaria-hashed-assets" },
            },
          ],
        },
      }),
    ],
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
