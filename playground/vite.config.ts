import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import path from "node:path";

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    viteStaticCopy({
      targets: [
        {
          src: "../packages/heroui-vue/dist/**/*.{mjs,js}",
          dest: "heroui-dist",
          rename: { stripBase: 3 },
        },
      ],
    }),
  ],
  optimizeDeps: {
    exclude: ["@vue/repl"],
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
});
