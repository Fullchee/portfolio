import { cloudflare } from "@cloudflare/vite-plugin";
import mdx from "@mdx-js/rollup";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vite-plus";

import { lint } from "./tools/oxlint/config.ts";

// The Cloudflare plugin starts workerd, which cannot load the test runner.
const plugins =
  process.env["VITEST"] === "true"
    ? [{ enforce: "pre", ...mdx() }, viteReact(), tailwindcss()]
    : [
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
      ];

export default defineConfig({
  server: { port: 3000 },
  // Keeps hashed files apart from public/assets, so public/_headers can cache them forever.
  build: { assetsDir: "_build" },
  plugins,
  test: {
    projects: [
      {
        extends: true,
        // With an empty cache, as in CI, a dependency found mid-run reloads the page with a second copy of React.
        optimizeDeps: {
          include: [
            "react-dom/client",
            "class-variance-authority",
            "@tanstack/react-router",
            "groundwork/ui",
          ],
        },
        test: {
          name: "browser",
          include: ["components/**/*.test.tsx"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            screenshotFailures: false,
            instances: [{ browser: "chromium" }],
          },
        },
      },
      {
        extends: true,
        test: {
          name: "node",
          include: ["{scripts,lib,components}/**/*.test.ts", "app/**/*.test.tsx"],
          // Each prune-worktrees test runs dozens of git commands.
          testTimeout: 30_000,
        },
      },
    ],
  },
  fmt: {
    sortPackageJson: false,
    sortTailwindcss: { stylesheet: "./styles/globals.css" },
    ignorePatterns: [
      // The Backlog.md CLI writes these files in its own style.
      "backlog/",
      "bun.lock",
      // TanStack Router writes this file on every dev and build run.
      "app/routeTree.gen.ts",
      "*.mdx",
      "tools/oxlint/anti-slop/",
    ],
  },
  lint,
});
