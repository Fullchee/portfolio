import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [viteReact(), tailwindcss()],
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
    // The Node test runner has the .test.ts files.
    include: ["components/**/*.test.tsx"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      screenshotFailures: false,
      instances: [{ browser: "chromium" }],
    },
  },
});
