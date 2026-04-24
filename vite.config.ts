import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from "path";

export default defineConfig({
  plugins: [TanStackRouterVite(), react(), tsconfigPaths()],
  build: {
    outDir: "dist/client",
  },
  resolve: {
    alias: {
      "node:async_hooks": resolve(__dirname, "src/shims/async-hooks.ts"),
    },
  },
});
