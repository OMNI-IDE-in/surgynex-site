import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  css: {
    transformer: "lightningcss",
  },
  build: {
    assetsInlineLimit: 16384,
  },
  resolve: {
    alias: {
      "@": `${process.cwd()}/src`,
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      server: { entry: "server" },
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: true,
        crawlLinks: false,
        failOnError: true,
      },
      pages: [
        { path: "/" },
        { path: "/products" },
        { path: "/products/spine-robotics" },
        { path: "/products/xvr" },
        { path: "/products/live" },
        { path: "/products/droc" },
        { path: "/research" },
        { path: "/research/omnispine" },
        { path: "/research/omnicbct" },
        { path: "/research/v7" },
        { path: "/compatibility" },
        { path: "/beta" },
        { path: "/about" },
        { path: "/contact" },
      ],
    }),
    viteReact(),
  ],
});
