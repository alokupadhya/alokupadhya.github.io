import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  // Pre-bundle these at startup so Vite doesn't lazily re-optimize them
  // mid-request (which can momentarily duplicate React during SSR and blank
  // the page the first time a /learn topic route is opened).
  optimizeDeps: {
    include: [
      "@radix-ui/react-tabs",
      "shiki/core",
      "shiki/engine/javascript",
      "@shikijs/langs/javascript",
      "@shikijs/langs/python",
      "@shikijs/themes/github-dark-default",
    ],
  },
  plugins: [
    // Cloudflare Workers SSR environment (build-time target).
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    // Resolve the "@/*" path alias from tsconfig.json.
    tsConfigPaths(),
    tailwindcss(),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR
    // error wrapper). @cloudflare/vite-plugin builds from this entry.
    // SPA mode: prerender a static index.html shell so the site can be hosted
    // statically (GitHub Pages) and hydrate client-side.
    tanstackStart({ server: { entry: "server" }, spa: { enabled: true } }),
    // TanStack Start does not bundle the React plugin; it must be added here.
    viteReact(),
  ],
});
