import { defineConfig, type UserConfig } from "tsdown";

const config: UserConfig = defineConfig({
  entry: "src/index.ts",
  deps: {
    neverBundle: ["vue", "@heroui/theme", "@vueuse/core", "motion-v"],
  },
  dts: true,
});

export default config;
