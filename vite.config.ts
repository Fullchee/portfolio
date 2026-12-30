import { cloudflare } from "@cloudflare/vite-plugin";
import mdx from "@mdx-js/rollup";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 3000 },
  // Keeps hashed files apart from public/assets, so public/_headers can cache them forever.
  build: { assetsDir: "_build" },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({
      srcDirectory: "app",
      prerender: {
        enabled: true,
        // Writes project.html, so /project needs no redirect to /project/.
        autoSubfolderIndex: false,
        // The crawler saves every link as text, which would corrupt the resume PDF.
        crawlLinks: false,
      },
      // Discovery finds only routes with a component.
      pages: [{ path: "/sitemap.xml" }, { path: "/llms.txt" }],
      sitemap: { enabled: false },
    }),
    { enforce: "pre", ...mdx() },
    viteReact(),
    tailwindcss(),
    sentryVitePlugin({
      org: "fullchee",
      project: "fullchee",
      // Only `bun run deploy` uploads source maps; it reads the token from .env.sentry-build-plugin.
      disable: process.env["SENTRY_UPLOAD"] !== "true",
      telemetry: false,
      sourcemaps: { delete: true },
    }),
  ],
});
