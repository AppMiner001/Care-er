// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { sitemapXml } from "./src/lib/pages";

export default defineConfig({
  vite: {
    plugins: [
      {
        name: "care-er:sitemap",
        apply: "build",
        generateBundle() {
          // Keep the site map available even if the application server is down.
          if (this.environment.name === "client") {
            this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemapXml() });
          }
        },
      },
    ],
  },
  tanstackStart: {
    server: { entry: "server" },
  },
  // Enable Nitro's Vercel preset so the build generates .vercel/output/functions/.
  // The Lovable config defaults output dirs to dist/*, which would override the preset's
  // own .vercel/output defaults — so we pass explicit paths to win that merge.
  nitro: {
    preset: "vercel",
    output: {
      dir: ".vercel/output",
      serverDir: ".vercel/output/functions/__server.func",
      publicDir: ".vercel/output/static",
    },
  },
});
